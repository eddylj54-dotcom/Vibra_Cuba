// app/(tabs)/live.tsx
// Pantalla para iniciar transmisión en vivo

import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { RTCView } from 'react-native-webrtc';
import { useStream } from '../../hooks/useStream';

export default function GoLiveScreen() {
  const {
    localStream,
    isStreaming,
    isConnecting,
    startStreaming,
    stopStreaming,
    changeQuality,
    switchCamera,
  } = useStream();

  const [streamId, setStreamId] = useState<string | null>(null);
  const [isPublic, setIsPublic] = useState(true);

  const handleGoLive = async () => {
    try {
      // Inicia con calidad 'MEDIUM' (720p) por defecto
      await changeQuality('MEDIUM');
      const id = await startStreaming('Mi Transmisión', isPublic);
      setStreamId(id);
    } catch {
      Alert.alert('Error', 'No se pudo iniciar la transmisión');
    }
  };

  const handleStopLive = async () => {
    if (streamId) {
      await stopStreaming(streamId);
      setStreamId(null);
    }
  };

  return (
    <View style={styles.container}>
      {/* Preview de cámara */}
      <View style={styles.cameraContainer}>
        {localStream ? (
          <RTCView
            streamURL={localStream.toURL()}
            style={styles.camera}
            objectFit="cover"
            mirror={true}
          />
        ) : (
          <View style={styles.placeholderCamera}>
            <Text style={styles.placeholderText}>Cámara apagada</Text>
          </View>
        )}

        {/* Botón de configuración */}
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => Alert.alert('Configuración', 'Funcionalidad pendiente.')}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Controles */}
      <View style={styles.controlsContainer}>
        <Text style={styles.title}>Listo para transmitir</Text>
        <Text style={styles.subtitle}>
          Presiona el botón para comenzar tu transmisión en vivo
        </Text>

        {/* Opciones de privacidad y calidad */}
        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={[
              styles.optionButton,
              isPublic && styles.optionButtonActive,
            ]}
            onPress={() => setIsPublic(true)}>
            <Text style={styles.optionIcon}>🔓</Text>
            <Text style={styles.optionText}>Público</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionButton,
              styles.optionButtonActive, // Dejarlo activo por defecto
            ]}
            onPress={() => changeQuality('MEDIUM')}>
            <Text style={styles.optionIcon}>📱</Text>
            <Text style={styles.optionText}>720p</Text>
          </TouchableOpacity>
        </View>

        {/* Botones de acción */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.cameraToggle}
            onPress={switchCamera}
            disabled={!localStream}>
            <Text style={styles.actionIcon}>🔄</Text>
          </TouchableOpacity>

          {/* Botón principal Go Live */}
          <TouchableOpacity
            style={[
              styles.goLiveButton,
              isStreaming && styles.goLiveButtonActive,
            ]}
            onPress={isStreaming ? handleStopLive : handleGoLive}
            disabled={isConnecting}>
            {isConnecting ? (
              <Text style={styles.goLiveIcon}>⏳</Text>
            ) : (
              <Text style={styles.goLiveIcon}>
                {isStreaming ? '⏹️' : '📡'}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  camera: {
    width: '100%',
    height: '100%',
  },
  placeholderCamera: {
    flex: 1,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
  },
  settingsButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsIcon: {
    fontSize: 24,
  },
  controlsContainer: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 32,
    paddingBottom: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  optionsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  optionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionButtonActive: {
    backgroundColor: '#E8E3FF',
    borderColor: '#7C6FFF',
  },
  optionIcon: {
    fontSize: 20,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  cameraToggle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIcon: {
    fontSize: 28,
  },
  goLiveButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#7C6FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#7C6FFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  goLiveButtonActive: {
    backgroundColor: '#FF6B6B',
  },
  goLiveIcon: {
    fontSize: 36,
  },
});
