import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput,
  Alert,
  Modal,
  Switch,
  ActivityIndicator,
  ScrollView
} from 'react-native';
import { RTCView } from 'react-native-webrtc';
import { useStream } from '@/hooks/useStream';
import { Ionicons } from '@expo/vector-icons';

type StreamQuality = 'LOW' | 'MEDIUM' | 'HIGH';

export default function GoLiveScreen() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [streamTitle, setStreamTitle] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [currentStreamId, setCurrentStreamId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedQuality, setSelectedQuality] = useState<StreamQuality>('MEDIUM');

  const {
    localStream,
    isStreaming,
    isConnecting,
    viewerCount,
    quality,
    error,
    startStreaming,
    stopStreaming,
    changeQuality,
    switchCamera,
    toggleMute,
  } = useStream();

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
    }
  }, [error]);

  const handleStartStream = async () => {
    if (!streamTitle.trim()) {
      Alert.alert('Error', 'Por favor ingresa un título para tu transmisión');
      return;
    }

    try {
      const streamId = await startStreaming(streamTitle, isPublic);
      setCurrentStreamId(streamId);
      setIsSettingsOpen(false);
    } catch (err) {
      console.error('Error al iniciar transmisión:', err);
    }
  };

  const handleStopStream = () => {
    Alert.alert(
      'Finalizar Transmisión',
      '¿Estás seguro de que deseas finalizar esta transmisión?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Finalizar',
          style: 'destructive',
          onPress: async () => {
            if (currentStreamId) {
              await stopStreaming(currentStreamId);
              setCurrentStreamId(null);
              setStreamTitle('');
            }
          },
        },
      ]
    );
  };

  const handleQualityChange = async (newQuality: StreamQuality) => {
    setSelectedQuality(newQuality);
    if (isStreaming) {
      await changeQuality(newQuality);
    }
  };

  const handleToggleMute = () => {
    toggleMute();
    setIsMuted(!isMuted);
  };

  const renderSettingsModal = () => (
    <Modal
      visible={isSettingsOpen}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setIsSettingsOpen(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Configurar Transmisión</Text>
            <TouchableOpacity onPress={() => setIsSettingsOpen(false)}>
              <Ionicons name="close" size={28} color="#333" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalBody}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Título de la transmisión</Text>
              <TextInput
                style={styles.input}
                placeholder="Ej: Mi primera transmisión en vivo"
                value={streamTitle}
                onChangeText={setStreamTitle}
                maxLength={100}
              />
            </View>

            <View style={styles.inputGroup}>
              <View style={styles.switchRow}>
                <View>
                  <Text style={styles.label}>Transmisión pública</Text>
                  <Text style={styles.helpText}>
                    {isPublic 
                      ? 'Todos podrán ver tu transmisión' 
                      : 'Solo personas con el enlace podrán verla'}
                  </Text>
                </View>
                <Switch
                  value={isPublic}
                  onValueChange={setIsPublic}
                  trackColor={{ false: '#ccc', true: '#7C6FFF' }}
                  thumbColor="#fff"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Calidad de video</Text>
              <View style={styles.qualityButtons}>
                {(['LOW', 'MEDIUM', 'HIGH'] as StreamQuality[]).map((q) => (
                  <TouchableOpacity
                    key={q}
                    style={[
                      styles.qualityButton,
                      selectedQuality === q && styles.qualityButtonActive,
                    ]}
                    onPress={() => handleQualityChange(q)}
                  >
                    <Text
                      style={[
                        styles.qualityButtonText,
                        selectedQuality === q && styles.qualityButtonTextActive,
                      ]}
                    >
                      {q === 'LOW' ? 'Baja (480p)' : q === 'MEDIUM' ? 'Media (720p)' : 'Alta (1080p)'}
                    </Text>
                    <Text style={styles.qualitySubtext}>
                      {q === 'LOW' ? 'Mejor para conexiones lentas' : 
                       q === 'MEDIUM' ? 'Recomendado' : 
                       'Requiere buena conexión'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartStream}
              disabled={!streamTitle.trim()}
            >
              <Text style={styles.startButtonText}>Iniciar Transmisión</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  if (isConnecting) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#7C6FFF" />
        <Text style={styles.loadingText}>Iniciando transmisión...</Text>
      </View>
    );
  }

  if (!isStreaming) {
    return (
      <View style={styles.container}>
        <View style={styles.cameraPlaceholder}>
          <Ionicons name="videocam-outline" size={80} color="#999" />
          <Text style={styles.placeholderText}>Lista para transmitir</Text>
          <Text style={styles.placeholderSubtext}>
            Configura tu transmisión y comparte con tu audiencia
          </Text>
        </View>

        <View style={styles.controlsContainer}>
          <Text style={styles.title}>¿Listo para transmitir?</Text>
          <Text style={styles.subtitle}>
            Transmite en vivo usando WebRTC con calidad optimizada
          </Text>

          <TouchableOpacity
            style={styles.goLiveButton}
            onPress={() => setIsSettingsOpen(true)}
          >
            <Ionicons name="radio-outline" size={36} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.goLiveText}>Iniciar transmisión</Text>
        </View>

        {renderSettingsModal()}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.streamContainer}>
        {localStream && (
          <RTCView
            streamURL={localStream.toURL()}
            style={styles.videoStream}
            objectFit="cover"
            mirror={true}
          />
        )}

        <View style={styles.liveIndicator}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>EN VIVO</Text>
        </View>

        <View style={styles.viewerCount}>
          <Ionicons name="eye-outline" size={20} color="#fff" />
          <Text style={styles.viewerCountText}>{viewerCount}</Text>
        </View>

        <View style={styles.streamInfo}>
          <Text style={styles.streamTitle} numberOfLines={2}>
            {streamTitle}
          </Text>
          <Text style={styles.qualityBadge}>
            {quality === 'LOW' ? '480p' : quality === 'MEDIUM' ? '720p' : '1080p'}
          </Text>
        </View>
      </View>

      <View style={styles.streamControls}>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={switchCamera}
        >
          <Ionicons name="camera-reverse-outline" size={28} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, isMuted && styles.controlButtonMuted]}
          onPress={handleToggleMute}
        >
          <Ionicons 
            name={isMuted ? "mic-off-outline" : "mic-outline"} 
            size={28} 
            color="#fff" 
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, styles.endButton]}
          onPress={handleStopStream}
        >
          <Ionicons name="stop" size={28} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => setIsSettingsOpen(true)}
        >
          <Ionicons name="settings-outline" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      {renderSettingsModal()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  streamContainer: {
    flex: 1,
    position: 'relative',
  },
  videoStream: {
    flex: 1,
    backgroundColor: '#000',
  },
  cameraPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    padding: 32,
  },
  placeholderText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
    marginTop: 24,
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
  controlsContainer: {
    backgroundColor: '#1a1a1a',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 32,
    paddingBottom: 48,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginBottom: 32,
  },
  goLiveButton: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#7C6FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#7C6FFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  goLiveText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginTop: 16,
  },
  liveIndicator: {
    position: 'absolute',
    top: 48,
    left: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(220, 38, 38, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
    marginRight: 6,
  },
  liveText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  viewerCount: {
    position: 'absolute',
    top: 48,
    right: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  viewerCountText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  streamInfo: {
    position: 'absolute',
    bottom: 100,
    left: 24,
    right: 24,
  },
  streamTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  qualityBadge: {
    alignSelf: 'flex-start',
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    backgroundColor: 'rgba(124, 111, 255, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  streamControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 32,
    backgroundColor: '#1a1a1a',
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButtonMuted: {
    backgroundColor: 'rgba(220, 38, 38, 0.6)',
  },
  endButton: {
    backgroundColor: 'rgba(220, 38, 38, 0.9)',
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  modalBody: {
    padding: 24,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  helpText: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
    maxWidth: '80%',
  },
  qualityButtons: {
    gap: 12,
  },
  qualityButton: {
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 16,
    backgroundColor: '#f9f9f9',
  },
  qualityButtonActive: {
    borderColor: '#7C6FFF',
    backgroundColor: '#f0edff',
  },
  qualityButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  qualityButtonTextActive: {
    color: '#7C6FFF',
  },
  qualitySubtext: {
    fontSize: 13,
    color: '#666',
  },
  modalFooter: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  startButton: {
    backgroundColor: '#7C6FFF',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
