import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function MiComponente() {
  const router = useRouter();
  const [nombre, setNombre] = useState('');

  const manejarInicio = () => {
    if (nombre.trim()) {
      router.push({ pathname: '/(tabs)/juego', params: { nombre } });
    } else {
      Alert.alert("Campo vacío", "Escribe un nombre de guerrero para continuar.");
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.badge}>FASE DE REGISTRO</Text>
      
      <Text style={styles.label}>NICKNAME:</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Introduce tu alias..."
        placeholderTextColor="#555"
        value={nombre}
        onChangeText={setNombre}
        autoCapitalize="words"
      />

      <TouchableOpacity 
        style={styles.btnNeon} 
        onPress={manejarInicio}
        activeOpacity={0.8}
      >
        <Text style={styles.btnText}>ENTRAR A LA ARENA</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#000', // Fondo negro puro
    padding: 30,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#D4FB79', // Borde verde neón
    width: '100%',
    shadowColor: '#D4FB79',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  badge: {
    backgroundColor: '#D4FB79',
    color: '#000',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 5,
    fontSize: 10,
    fontWeight: '900',
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#D4FB79',
    marginBottom: 10,
    letterSpacing: 1,
  },
  input: {
    width: '100%',
    height: 55,
    backgroundColor: '#111',
    borderRadius: 12,
    paddingHorizontal: 15,
    color: '#fff',
    fontSize: 18,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#333',
  },
  btnNeon: {
    backgroundColor: '#D4FB79',
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D4FB79',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  btnText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
});