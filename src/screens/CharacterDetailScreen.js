import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import CharacterAvatar from '../components/CharacterAvatar';
import StarfieldBackground from '../components/StarfieldBackground';
import { formatValue } from '../utils/formatters';

function InfoRow({ label, value, theme, isLast = false }) {
  return (
    <View
      style={[
        styles.row,
        !isLast && { borderBottomWidth: 1, borderBottomColor: theme.border },
      ]}
    >
      <Text style={[styles.label, { color: theme.secondaryText }]}>{label}</Text>
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

export default function CharacterDetailScreen({ route }) {
  const { theme } = useTheme();
  const { isSaved, toggleSave } = useFavorites();
  const { character } = route.params || {};
  const saved = isSaved(character?.url);

  const [homeworldName, setHomeworldName] = useState(null);
  const [homeworldLoading, setHomeworldLoading] = useState(false);
  const [films, setFilms] = useState([]);
  const [filmsLoading, setFilmsLoading] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    async function fetchHomeworld() {
      if (!character?.homeworld) {
        setHomeworldName('Bilinmiyor');
        return;
      }

      setHomeworldLoading(true);
      try {
        const response = await fetch(character.homeworld);
        if (!response.ok) {
          throw new Error('Gezegen bilgisi alınamadı');
        }
        const data = await response.json();
        if (!isCancelled) {
          setHomeworldName(formatValue(data.name));
        }
      } catch (err) {
        if (!isCancelled) {
          setHomeworldName('Alınamadı');
        }
      } finally {
        if (!isCancelled) {
          setHomeworldLoading(false);
        }
      }
    }

    fetchHomeworld();

    return () => {
      isCancelled = true;
    };
  }, [character?.homeworld]);

  useEffect(() => {
    let isCancelled = false;

    async function fetchFilms() {
      const filmUrls = character?.films;
      if (!Array.isArray(filmUrls) || filmUrls.length === 0) {
        setFilms([]);
        return;
      }

      setFilmsLoading(true);
      try {
        const results = await Promise.all(
          filmUrls.map(async (url) => {
            const response = await fetch(url);
            if (!response.ok) {
              return null;
            }
            const data = await response.json();
            const year = data.release_date
              ? String(data.release_date).slice(0, 4)
              : '';
            return {
              url,
              title: data.title || 'Bilinmiyor',
              year,
            };
          })
        );
        if (!isCancelled) {
          setFilms(results.filter(Boolean));
        }
      } catch (err) {
        if (!isCancelled) {
          setFilms([]);
        }
      } finally {
        if (!isCancelled) {
          setFilmsLoading(false);
        }
      }
    }

    fetchFilms();

    return () => {
      isCancelled = true;
    };
  }, [character?.films]);

  if (!character) {
    return (
      <StarfieldBackground>
        <View style={styles.center}>
          <Text style={[styles.errorText, { color: theme.secondaryText }]}>
            Karakter bilgisi bulunamadı.
          </Text>
        </View>
      </StarfieldBackground>
    );
  }

  return (
    <StarfieldBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
      <View
        style={[
          styles.headerCard,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <CharacterAvatar
          url={character.url}
          name={character.name}
          size={120}
          borderRadius={16}
        />
        <Text style={[styles.name, { color: theme.text }]}>
          {formatValue(character.name)}
        </Text>
        <View style={styles.homeworldRow}>
          <Text style={[styles.homeworldLabel, { color: theme.secondaryText }]}>
            Gezegen:{' '}
          </Text>
          {homeworldLoading ? (
            <ActivityIndicator size="small" color={theme.primary} />
          ) : (
            <Text style={[styles.homeworldValue, { color: theme.primary }]}>
              {homeworldName || 'Bilinmiyor'}
            </Text>
          )}
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.saveButton,
          saved
            ? {
                backgroundColor: theme.card,
                borderWidth: 1.5,
                borderColor: theme.danger,
              }
            : { backgroundColor: theme.primary },
        ]}
        onPress={() => toggleSave(character)}
      >
        <Text
          style={[
            styles.saveButtonText,
            { color: saved ? theme.danger : theme.primaryText },
          ]}
        >
          {saved ? 'Kaydedilenlerden Çıkar' : '★ Kaydet'}
        </Text>
      </TouchableOpacity>

      <View
        style={[
          styles.infoCard,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <InfoRow
          label="Boy"
          value={formatValue(character.height, 'cm')}
          theme={theme}
        />
        <InfoRow
          label="Kütle"
          value={formatValue(character.mass, 'kg')}
          theme={theme}
        />
        <InfoRow
          label="Doğum Yılı"
          value={formatValue(character.birth_year)}
          theme={theme}
        />
        <InfoRow
          label="Cinsiyet"
          value={formatValue(character.gender)}
          theme={theme}
        />
        <InfoRow
          label="Saç Rengi"
          value={formatValue(character.hair_color)}
          theme={theme}
        />
        <InfoRow
          label="Göz Rengi"
          value={formatValue(character.eye_color)}
          theme={theme}
          isLast
        />
      </View>

      <View
        style={[
          styles.filmsCard,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Göründüğü Filmler
        </Text>
        {filmsLoading ? (
          <ActivityIndicator
            size="small"
            color={theme.primary}
            style={styles.filmsLoader}
          />
        ) : films.length === 0 ? (
          <Text style={[styles.emptyFilms, { color: theme.secondaryText }]}>
            Film bilgisi bulunamadı.
          </Text>
        ) : (
          films.map((film, index) => (
            <View
              key={film.url}
              style={[
                styles.filmRow,
                index < films.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.filmTitle, { color: theme.text }]}>
                🎬 {film.title}
              </Text>
              {film.year ? (
                <Text style={[styles.filmYear, { color: theme.secondaryText }]}>
                  {film.year}
                </Text>
              ) : null}
            </View>
          ))
        )}
      </View>
      </ScrollView>
    </StarfieldBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 15,
  },
  headerCard: {
    alignItems: 'center',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 14,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 14,
    marginBottom: 8,
    textAlign: 'center',
  },
  homeworldRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  homeworldLabel: {
    fontSize: 15,
  },
  homeworldValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  saveButton: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 14,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  infoCard: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  label: {
    fontSize: 15,
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
  },
  filmsCard: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
    marginTop: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  filmsLoader: {
    marginVertical: 12,
  },
  emptyFilms: {
    fontSize: 14,
    paddingBottom: 10,
  },
  filmRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  filmTitle: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    marginRight: 8,
  },
  filmYear: {
    fontSize: 13,
  },
});
