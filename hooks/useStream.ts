// hooks/useStream.ts
import { getMediaConstraints, transformSDP, WebRTCConfig } from '../config/webrtc.config';
import { getDatabase, onValue, push, ref, remove, set } from 'firebase/database';
import { useCallback, useEffect, useRef, useState } from 'react';
import { 
  mediaDevices, 
  MediaStream, 
  RTCIceCandidate,
  RTCPeerConnection, 
  RTCSessionDescription
} from 'react-native-webrtc';

type StreamQuality = 'LOW' | 'MEDIUM' | 'HIGH';

export const useStream = (streamId?: string) => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [viewerCount, setViewerCount] = useState(0);
  const [quality, setQuality] = useState<StreamQuality>('MEDIUM');
  const [error, setError] = useState<string | null>(null);

  const peerConnection = useRef<RTCPeerConnection | null>(null);
  const database = getDatabase();

  // Iniciar transmisión (broadcaster)
  const startStreaming = useCallback(async (streamTitle: string, isPublic: boolean = true) => {
    try {
      setIsConnecting(true);
      setError(null);

      const constraints = getMediaConstraints(quality);
      const stream = await mediaDevices.getUserMedia(constraints);
      setLocalStream(stream);

      const streamsRef = ref(database, 'streams');
      const newStreamRef = push(streamsRef);
      const newStreamId = newStreamRef.key;

      if (!newStreamId) {
        throw new Error('Failed to create stream ID');
      }

      await set(newStreamRef, {
        id: newStreamId,
        title: streamTitle,
        isPublic,
        quality,
        startedAt: Date.now(),
        viewerCount: 0,
        status: 'live',
      });

      const signalRef = ref(database, `signaling/${newStreamId}`);
      onValue(signalRef, async (snapshot) => {
        const data = snapshot.val();
        if (!data) return;

        for (const [viewerId, viewerData] of Object.entries(data)) {
          const vData = viewerData as any;
          if (vData?.type === 'offer' && vData?.sdp) {
            await handleViewerOffer(newStreamId, viewerId, vData.sdp, stream);
          }
        }
      });

      setIsStreaming(true);
      setIsConnecting(false);

      return newStreamId;
    } catch (err) {
      console.error('Error starting stream:', err);
      setError('No se pudo iniciar la transmisión');
      setIsConnecting(false);
      throw err;
    }
  }, [quality, database, handleViewerOffer]);

  const handleViewerOffer = useCallback(async (
    streamId: string,
    viewerId: string,
    offerSDP: string,
    stream: MediaStream
  ) => {
    try {
      const pc = new RTCPeerConnection(WebRTCConfig);

      stream.getTracks().forEach((track) => {
        pc.addTrack(track, stream);
      });

      pc.addEventListener('icecandidate', (event: any) => {
        if (event.candidate) {
          const candidateRef = ref(
            database,
            `signaling/${streamId}/${viewerId}/candidates`
          );
          push(candidateRef, {
            candidate: JSON.stringify(event.candidate),
          });
        }
      });

      await pc.setRemoteDescription(
        new RTCSessionDescription({
          type: 'offer',
          sdp: offerSDP,
        })
      );

      const answer = await pc.createAnswer();
      if (answer.sdp) {
        answer.sdp = transformSDP(answer.sdp);
      }
      await pc.setLocalDescription(answer);

      const answerRef = ref(database, `signaling/${streamId}/${viewerId}/answer`);
      await set(answerRef, {
        type: 'answer',
        sdp: pc.localDescription?.sdp || '',
      });

      peerConnection.current = pc;
    } catch (err) {
      console.error('Error handling viewer offer:', err);
    }
  }, [database]);

  const joinStream = useCallback(async (streamId: string) => {
    try {
      setIsConnecting(true);
      setError(null);

      const pc = new RTCPeerConnection(WebRTCConfig);
      peerConnection.current = pc;

      pc.addEventListener('track', (event: any) => {
        if (event.streams && event.streams[0]) {
          setRemoteStream(event.streams[0]);
        }
      });

      const offer = await pc.createOffer({
        offerToReceiveVideo: true,
        offerToReceiveAudio: true,
      });

      await pc.setLocalDescription(offer);

      const viewerId = `viewer_${Date.now()}`;
      const offerRef = ref(database, `signaling/${streamId}/${viewerId}`);
      await set(offerRef, {
        type: 'offer',
        sdp: pc.localDescription?.sdp || '',
      });

      const answerRef = ref(database, `signaling/${streamId}/${viewerId}/answer`);
      onValue(answerRef, async (snapshot) => {
        const answerData = snapshot.val() as any;
        if (answerData?.sdp) {
          await pc.setRemoteDescription(
            new RTCSessionDescription({
              type: 'answer',
              sdp: answerData.sdp,
            })
          );
        }
      });

      const candidatesRef = ref(database, `signaling/${streamId}/${viewerId}/candidates`);
      onValue(candidatesRef, (snapshot) => {
        const candidates = snapshot.val();
        if (candidates) {
          Object.values(candidates).forEach((candidateData: any) => {
            const candidate = JSON.parse(candidateData.candidate);
            pc.addIceCandidate(new RTCIceCandidate(candidate));
          });
        }
      });

      const viewerCountRef = ref(database, `streams/${streamId}/viewerCount`);
      onValue(viewerCountRef, (snapshot) => {
        setViewerCount(snapshot.val() || 0);
      });

      setIsConnecting(false);
    } catch (err) {
      console.error('Error joining stream:', err);
      setError('No se pudo conectar a la transmisión');
      setIsConnecting(false);
      throw err;
    }
  }, [database]);

  const stopStreaming = useCallback(async (streamId: string) => {
    try {
      if (peerConnection.current) {
        peerConnection.current.close();
        peerConnection.current = null;
      }

      if (localStream) {
        localStream.getTracks().forEach((track) => track.stop());
        setLocalStream(null);
      }

      if (streamId) {
        const streamRef = ref(database, `streams/${streamId}`);
        await set(streamRef, {
          status: 'ended',
          endedAt: Date.now(),
        });

        const signalRef = ref(database, `signaling/${streamId}`);
        await remove(signalRef);
      }

      setIsStreaming(false);
      setRemoteStream(null);
    } catch (err) {
      console.error('Error stopping stream:', err);
    }
  }, [localStream, database]);

  const changeQuality = useCallback(async (newQuality: StreamQuality) => {
    if (!localStream) return;

    try {
      const constraints = getMediaConstraints(newQuality);
      const videoTrack = localStream.getVideoTracks()[0];
      
      if (videoTrack) {
        await videoTrack.applyConstraints(constraints.video as any);
        setQuality(newQuality);
      }
    } catch (err) {
      console.error('Error changing quality:', err);
      setError('No se pudo cambiar la calidad');
    }
  }, [localStream]);

  const switchCamera = useCallback(() => {
    if (localStream) {
      const videoTrack = localStream.getVideoTracks()[0] as any;
      if (videoTrack?._switchCamera) {
        videoTrack._switchCamera();
      }
    }
  }, [localStream]);

  const toggleMute = useCallback(() => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
      }
    }
  }, [localStream]);

  useEffect(() => {
    return () => {
      if (localStream) {
        localStream.getTracks().forEach((track) => track.stop());
      }
      if (peerConnection.current) {
        peerConnection.current.close();
      }
    };
  }, [localStream]);

  return {
    localStream,
    remoteStream,
    isStreaming,
    isConnecting,
    viewerCount,
    quality,
    error,
    startStreaming,
    joinStream,
    stopStreaming,
    changeQuality,
    switchCamera,
    toggleMute,
  };
};
