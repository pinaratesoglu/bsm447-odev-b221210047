import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const DARK_BG = require('../../assets/space-bg-dark.jpg');
const LIGHT_BG = require('../../assets/space-bg-light.jpg');

export default function StarfieldBackground({ children }) {
  const { isDark } = useTheme();

  return (
    <ImageBackground
      source={isDark ? DARK_BG : LIGHT_BG}
      style={styles.background}
      resizeMode="cover"
    >
      <View
        style={[
          styles.overlay,
          {
            backgroundColor: isDark
              ? 'rgba(11, 17, 32, 0.35)'
              : 'rgba(255, 255, 255, 0.2)',
          },
        ]}
      >
        {children}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
  },
});
