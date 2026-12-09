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

function formatValue(value, unit = '') {
  if (!value || String(value).trim().toLowerCase() === 'unknown') {
    return 'Bilinmiyor';
  }
  return unit ? `${value} ${unit}` : String(value);
}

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

  if (!character) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={[styles.errorText, { color: theme.secondaryText }]}>
          Karakter bilgisi bulunamadı.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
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
    </ScrollView>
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
});
