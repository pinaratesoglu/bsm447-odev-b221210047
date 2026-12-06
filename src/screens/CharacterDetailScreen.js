import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function CharacterDetailScreen({ route }) {
  const { character } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{character?.name || 'Karakter Detayı'}</Text>
      <Text style={styles.subtitle}>
        Karakterin boy, kütle, gezegen bilgisi ve kaydetme düğmesi burada olacak.
      </Text>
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
  },
});
