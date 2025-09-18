import { Text, View, StyleSheet, Pressable, Button } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { useCameraPermissions} from 'expo-camera';
import { router } from 'expo-router';


export default function Index() {
  const [permission, requestPermission] = useCameraPermissions();

 const openCamera = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        alert('Necesitamos permisos de cámara para continuar');
        return;
      }
    }
    
    router.push('./camera');
  };

  // Si los permisos están cargando
  if (!permission) {
    return <View style={styles.container}><Text>Cargando...</Text></View>;
  }



  return (
    <View style={styles.container}>
      <Ionicons name="camera" size={80} color="#1E40AF" style={styles.cameraIcon} />
      <Text style={styles.title}>App de camara</Text>
      <Text style={styles.subtitle}>Apriete el boton de camara para tomar una foto</Text>

      <Pressable
        style={({ pressed }) => [
          styles.cameraButton,        // ← Estilo base
          pressed && {               // ← Estilo cuando presionas
            backgroundColor: 'rgb(210, 230, 255)',
            opacity: 0.8,
          }
        ]}
        onPress={() => openCamera()}
      >
        <Ionicons name="camera" size={30} color="white" />
        <Text style={styles.buttonText}>Abrir Cámara</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    paddingTop: 100,
  },
  cameraIcon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  cameraButton: {
    backgroundColor: '#1E40AF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },

});


