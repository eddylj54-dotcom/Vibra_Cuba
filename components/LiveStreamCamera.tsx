import React, { useEffect, useRef, useState, useCallback } from 'react';
import { View, Text, StyleSheet, Button, Platform } from 'react-native';
import { Camera } from 'expo-camera';
import { RTCView, mediaDevices } from 'react-native-webrtc';

interface LiveStreamCameraProps {
  onStreamReady?: (stream: MediaStream) => void;
}

const LiveStreamCamera: React.FC<LiveStreamCameraProps> = ({ onStreamReady }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const cameraRef = useRef<Camera>(null);

  useEffect(() => {
    (async () => {
      if (localStream) return;
      const { status: cameraStatus } = await Camera.requestCameraPermissionsAsync();
      const { status: microphoneStatus } = await Camera.requestMicrophonePermissionsAsync();
      
      if (cameraStatus === 'granted' && microphoneStatus === 'granted') {
        setHasPermission(true);
        startLocalStream();
      } else {
        setHasPermission(false);
        console.log('Permisos de cámara o micrófono denegados');
      }
    })();

    return () => {
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [localStream, startLocalStream]);

  const startLocalStream = useCallback(async () => {
    try {
      const stream = await mediaDevices.getUserMedia({
        audio: true,
        video: {
          width: 640,
          height: 480,
          frameRate: 30,
        },
      });
      setLocalStream(stream);
      if (onStreamReady) {
        onStreamReady(stream);
      }
    } catch (error) {
      console.error('Error al obtener el stream local:', error);
    }
  }, [onStreamReady]);

  if (hasPermission === null) {
    return <View style={styles.container}><Text>Solicitando permisos...</Text></View>;
  }
  if (hasPermission === false) {
    return <View style={styles.container}><Text>No se pudo acceder a la cámara o al micrófono.</Text></View>;
  }

  return (
    <View style={styles.container}>
      {localStream && Platform.OS !== 'web' ? (
        <Camera style={styles.camera} ref={cameraRef} type={Camera.Constants.Type.front}>
          <RTCView streamURL={localStream.toURL()} style={styles.rtcView} objectFit={'cover'} />
        </Camera>
      ) : localStream && Platform.OS === 'web' ? (
        <RTCView streamURL={localStream.toURL()} style={styles.rtcView} objectFit={'cover'} />
      ) : (
        <Text>Iniciando cámara...</Text>
      )}
      <Button title="Recargar Stream" onPress={startLocalStream} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
  rtcView: {
    width: '100%',
    height: '100%',
  },
});

export default LiveStreamCamera;
