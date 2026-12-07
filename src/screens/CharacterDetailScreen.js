import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function CharacterDetailScreen({ route }) {
  const { theme } = useTheme();
  const { character } = route.params || {};

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>
        {character?.name || 'Karakter Detayı'}
      </Text>
      <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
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
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
  },
});
