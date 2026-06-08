
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';




export default function HomeScreen() {
  const router = useRouter();

  const [visitCount, setVisitCount] = useState(0);

  useEffect(() => {
    console.log('Home screen loaded');
  }, []); 

  function handleViewMenu() {

    setVisitCount(visitCount + 1);

    router.push('/menu');
  }

  return (
    <View style={styles.container}>

      
      <Text style={styles.title}>Le Petit Souk</Text>

      
      <Text style={styles.subtitle}>Restaurant Traditionnel Marocain</Text>

      
      <Text style={styles.welcome}>
        Bienvenue ! Découvrez nos plats traditionnels préparés avec amour au cœur de Beni Mellal.
      </Text>

     
      {visitCount > 0 && (
        <Text style={styles.counter}>
          Vous avez consulté le menu {visitCount} fois
        </Text>
      )}

     
      <TouchableOpacity style={styles.button} onPress={handleViewMenu}>
        <Text style={styles.buttonText}>Voir le Menu</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF6EC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: '500',
    color: '#C1440E',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#9B6A3E',
    textAlign: 'center',
    marginBottom: 24,
    letterSpacing: 1,
  },
  welcome: {
    fontSize: 15,
    color: '#2C1A0E',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  counter: {
    fontSize: 13,
    color: '#9B6A3E',
    marginBottom: 16,
    fontStyle: 'italic',
  },
  button: {
    backgroundColor: '#C1440E',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 12,
  },
  buttonText: {
    color: '#FDF6EC',
    fontSize: 16,
    fontWeight: '500',
  },
});