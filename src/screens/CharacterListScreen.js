import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CharacterListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Karakterler</Text>
      <Text style={styles.subtitle}>
        SWAPI karakter listesi ve arama alanı burada yer alacak.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate('CharacterDetail', {
            character: {
              name: 'Luke Skywalker',
              height: '172',
              mass: '77',
              url: 'https://swapi.dev/api/people/1/',
            },
          })
        }
      >
        <Text style={styles.buttonText}>Örnek Detay Ekranını Aç</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#1f2937',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});
