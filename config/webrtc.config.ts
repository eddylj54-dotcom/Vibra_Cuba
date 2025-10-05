// config/webrtc.config.ts
// Configuración optimizada para conexiones lentas (Cuba)

export const STREAM_QUALITY = {
  LOW: {
    width: 480,
    height: 640,
    frameRate: 24,
    bitrate: 500000, // 500kbps
  },
  MEDIUM: {
    width: 720,
    height: 1280,
    frameRate: 30,
    bitrate: 1000000, // 1Mbps - DEFAULT para Cuba
  },
  HIGH: {
    width: 1080,
    height: 1920,
    frameRate: 30,
    bitrate: 2500000, // 2.5Mbps
  },
};

export const WebRTCConfig = {
  // Servidores STUN/TURN gratuitos
  iceServers: [
    {
      urls: 'stun:stun.l.google.com:19302',
    },
    {
      urls: 'stun:stun1.l.google.com:19302',
    },
    // Para conexiones muy difíciles, considera agregar un servidor TURN
    // {
    //   urls: 'turn:tu-servidor-turn.com:3478',
    //   username: 'usuario',
    //   credential: 'password'
    // }
  ],
  
  // Configuración de transporte optimizada para latencia
  iceCandidatePoolSize: 10,
  
  // Configuración de conexión
  bundlePolicy: 'max-bundle' as RTCBundlePolicy,
  rtcpMuxPolicy: 'require' as RTCRtcpMuxPolicy,
};

// Configuración de medios por defecto (720p)
export const getMediaConstraints = (quality: keyof typeof STREAM_QUALITY = 'MEDIUM') => {
  const selectedQuality = STREAM_QUALITY[quality];
  
  return {
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
      sampleRate: 44100,
    },
    video: {
      width: { ideal: selectedQuality.width },
      height: { ideal: selectedQuality.height },
      frameRate: { ideal: selectedQuality.frameRate },
      facingMode: 'user', // 'user' para cámara frontal, 'environment' para trasera
    },
  };
};

// Configuración de codificación optimizada
export const getEncodingParameters = (quality: keyof typeof STREAM_QUALITY = 'MEDIUM') => {
  const selectedQuality = STREAM_QUALITY[quality];
  
  return [
    {
      maxBitrate: selectedQuality.bitrate,
      maxFramerate: selectedQuality.frameRate,
      // Adaptive bitrate - se ajusta automáticamente según la conexión
      scaleResolutionDownBy: 1,
    },
  ];
};

// Configuración de SDP para optimizar
export const transformSDP = (sdp: string): string => {
  let transformedSDP = sdp;
  
  // Forzar codec VP8 o H.264 (más eficientes para conexiones lentas)
  // VP8 es bueno para web, H.264 es mejor para mobile
  transformedSDP = transformedSDP.replace(
    /(m=video.*\r\n)/,
    '$1a=fmtp:96 x-google-start-bitrate=1000\r\n'
  );
  
  return transformedSDP;
};