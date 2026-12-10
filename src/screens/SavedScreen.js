import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import CharacterAvatar from '../components/CharacterAvatar';
import StarfieldBackground from '../components/StarfieldBackground';

export default function SavedScreen({ navigation }) {
  const { theme } = useTheme();
  const { savedCharacters, removeSaved } = useFavorites();

  if (savedCharacters.length === 0) {
    return (
      <StarfieldBackground>
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyIcon, { color: theme.secondaryText }]}>☆</Text>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>
            Henüz kaydedilmiş karakter yok.
          </Text>
          <Text style={[styles.emptySubtitle, { color: theme.secondaryText }]}>
            Bir karakterin detay sayfasından "Kaydet" düğmesine dokunarak buraya
            ekleyebilirsiniz.
          </Text>
        </View>
      </StarfieldBackground>
    );
  }

  return (
    <StarfieldBackground>
      <View style={styles.container}>
      <FlatList
        data={savedCharacters}
        keyExtractor={(item) => item.url}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            <TouchableOpacity
              style={styles.cardMain}
              onPress={() =>
                navigation.navigate('CharacterDetail', { character: item })
              }
            >
              <CharacterAvatar url={item.url} name={item.name} size={48} />
              <Text style={[styles.name, { color: theme.text }]}>
                {item.name}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.removeButton, { borderColor: theme.danger }]}
              onPress={() => removeSaved(item.url)}
            >
              <Text style={[styles.removeText, { color: theme.danger }]}>
                Çıkar
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
      </View>
    </StarfieldBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyIcon: {
    fontSize: 44,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  listContent: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  cardMain: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
    marginRight: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    flexShrink: 1,
  },
  removeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  removeText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
