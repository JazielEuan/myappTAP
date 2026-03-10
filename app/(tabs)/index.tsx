import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import MiComponente from '@/components/MiComponente';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      // 1. Colores de encabezado más agresivos (Naranja/Negro)
      headerBackgroundColor={{ light: '#D4FB79', dark: '#000000' }}
      headerImage={
        <Image
          // 2. Si tienes otra imagen, cámbiala aquí. Si no, le aplicamos un estilo distinto
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.headerImageCustom}
        />
      }>
      
      {/* 3. Contenedor principal con estilo de tarjeta */}
      <ThemedView style={styles.mainCard}>
        <ThemedView style={styles.headerRow}>
          <ThemedText type="title" style={styles.pixelTitle}>TAP TAP ARENA</ThemedText>
          <HelloWave />
        </ThemedView>
        
        <ThemedText style={styles.description}>
          Prepárate para el desafío. Ingresa tu nombre abajo y demuestra quién es el más rápido.
        </ThemedText>
      </ThemedView>

      {/* 4. Tu componente ahora vive dentro de una zona destacada */}
      <View style={styles.actionZone}>
        <MiComponente />
      </View>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 10,
  },
  mainCard: {
    marginTop: -20, // Efecto de superposición sobre el header
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 25,
    backgroundColor: '#1A1A1A', // Fondo gris muy oscuro
    borderWidth: 1,
    borderColor: '#D4FB79', // Bordes neón
    shadowColor: '#D4FB79',
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  pixelTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#D4FB79', // Texto color Lima Neón
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  description: {
    color: '#CCCCCC',
    textAlign: 'center',
    lineHeight: 22,
    fontSize: 14,
  },
  actionZone: {
    padding: 20,
    marginTop: 10,
  },
  headerImageCustom: {
    height: 200,
    width: '100%',
    bottom: 0,
    position: 'absolute',
    opacity: 0.8,
    // Eliminamos el left: 0 para que pueda centrarse o cubrir más
  },
});