import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import CharacterAvatar from '../components/CharacterAvatar';
import StarfieldBackground from '../components/StarfieldBackground';
import { formatValue } from '../utils/formatters';

const API_URL = 'https://swapi.dev/api/people/';

export default function CharacterListScreen({ navigation }) {
  const { theme } = useTheme();
  const [characters, setCharacters] = useState([]);
  const [nextUrl, setNextUrl] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [loadMoreError, setLoadMoreError] = useState(null);

  const fetchCharacters = async () => {
    setLoading(true);
    setError(null);
    setLoadMoreError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Veri alınamadı');
      }
      const data = await response.json();
      setCharacters(data.results || []);
      setNextUrl(data.next || null);
    } catch (err) {
      setError('Karakterler yüklenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  const loadMoreCharacters = async () => {
    if (!nextUrl || loadingMore) {
      return;
    }

    setLoadingMore(true);
    setLoadMoreError(null);
    try {
      const response = await fetch(nextUrl);
      if (!response.ok) {
        throw new Error('Sonraki sayfa alınamadı');
      }
      const data = await response.json();
      const newResults = data.results || [];
      setCharacters((prev) => {
        const existingUrls = new Set(prev.map((item) => item.url));
        const uniqueNew = newResults.filter((item) => !existingUrls.has(item.url));
        return [...prev, ...uniqueNew];
      });
      setNextUrl(data.next || null);
    } catch (err) {
      setLoadMoreError('Sonraki sayfa yüklenemedi. Tekrar deneyin.');
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCharacters = normalizedQuery
    ? characters.filter((item) =>
        item.name.toLowerCase().includes(normalizedQuery)
      )
    : characters;

  if (loading) {
    return (
      <StarfieldBackground>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={[styles.statusText, { color: theme.secondaryText }]}>
            Karakterler yükleniyor...
          </Text>
        </View>
      </StarfieldBackground>
    );
  }

  if (error) {
    return (
      <StarfieldBackground>
        <View style={styles.center}>
          <Text style={[styles.errorText, { color: theme.danger }]}>{error}</Text>
          <TouchableOpacity
            style={[styles.retryButton, { backgroundColor: theme.primary }]}
            onPress={fetchCharacters}
          >
            <Text style={[styles.retryButtonText, { color: theme.primaryText }]}>
              Tekrar Dene
            </Text>
          </TouchableOpacity>
        </View>
      </StarfieldBackground>
    );
  }

  return (
    <StarfieldBackground>
      <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: theme.inputBackground,
              borderColor: theme.border,
              color: theme.text,
            },
          ]}
          placeholder="Karakter ara..."
          placeholderTextColor={theme.secondaryText}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCorrect={false}
        />
      </View>

      <FlatList
        data={filteredCharacters}
        keyExtractor={(item) => item.url}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: theme.secondaryText }]}>
            Eşleşen karakter bulunamadı.
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.card,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
            onPress={() =>
              navigation.navigate('CharacterDetail', { character: item })
            }
          >
            <View style={styles.cardLeft}>
              <CharacterAvatar url={item.url} name={item.name} size={48} />
              <View style={styles.cardTextGroup}>
                <Text style={[styles.name, { color: theme.text }]}>
                  {item.name}
                </Text>
                <Text
                  style={[styles.metaText, { color: theme.secondaryText }]}
                  numberOfLines={1}
                >
                  Boy: {formatValue(item.height, 'cm')} • Kütle:{' '}
                  {formatValue(item.mass, 'kg')}
                </Text>
              </View>
            </View>
            <Text style={[styles.chevron, { color: theme.secondaryText }]}>
              ›
            </Text>
          </TouchableOpacity>
        )}
        ListFooterComponent={
          nextUrl ? (
            <View style={styles.footer}>
              {loadMoreError ? (
                <Text style={[styles.loadMoreError, { color: theme.danger }]}>
                  {loadMoreError}
                </Text>
              ) : null}
              <TouchableOpacity
                style={[
                  styles.loadMoreButton,
                  { backgroundColor: theme.primary },
                  loadingMore && styles.loadMoreButtonDisabled,
                ]}
                onPress={loadMoreCharacters}
                disabled={loadingMore}
              >
                {loadingMore ? (
                  <ActivityIndicator size="small" color={theme.primaryText} />
                ) : (
                  <Text
                    style={[
                      styles.loadMoreText,
                      { color: theme.primaryText },
                    ]}
                  >
                    Daha fazla
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          ) : null
        }
      />
      </View>
    </StarfieldBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  statusText: {
    marginTop: 12,
    fontSize: 15,
  },
  errorText: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  searchInput: {
    height: 44,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  listContent: {
    padding: 16,
    paddingTop: 10,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 32,
    fontSize: 15,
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
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  cardTextGroup: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    flexShrink: 1,
  },
  metaText: {
    fontSize: 13,
    marginTop: 2,
  },
  chevron: {
    fontSize: 22,
    fontWeight: '400',
  },
  footer: {
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 16,
  },
  loadMoreError: {
    fontSize: 13,
    marginBottom: 8,
    textAlign: 'center',
  },
  loadMoreButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
    minWidth: 140,
    alignItems: 'center',
  },
  loadMoreButtonDisabled: {
    opacity: 0.7,
  },
  loadMoreText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
