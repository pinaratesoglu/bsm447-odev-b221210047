import React, { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const IMAGE_BASE_URL =
  'https://raw.githubusercontent.com/vieraboschkova/swapi-gallery/master/static/assets/img/people';

export function getCharacterImageUrl(url) {
  if (!url) {
    return null;
  }
  const match = String(url).match(/\/people\/(\d+)\/?$/);
  if (!match) {
    return null;
  }
  return `${IMAGE_BASE_URL}/${match[1]}.jpg`;
}

function getInitials(name) {
  if (!name) {
    return '?';
  }
  const parts = String(name).trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export default function CharacterAvatar({
  url,
  name,
  size = 48,
  borderRadius = 10,
}) {
  const { theme } = useTheme();
  const [hasError, setHasError] = useState(false);

  const imageUrl = getCharacterImageUrl(url);

  if (!imageUrl || hasError) {
    return (
      <View
        style={[
          styles.fallback,
          {
            width: size,
            height: size,
            borderRadius,
            backgroundColor: theme.border,
          },
        ]}
      >
        <Text
          style={[
            styles.initials,
            { color: theme.text, fontSize: Math.round(size * 0.36) },
          ]}
        >
          {getInitials(name)}
        </Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: imageUrl }}
      style={{
        width: size,
        height: size,
        borderRadius,
        backgroundColor: theme.border,
      }}
      resizeMode="cover"
      onError={() => setHasError(true)}
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontWeight: '700',
  },
});
