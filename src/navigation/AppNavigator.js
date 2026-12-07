import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useTheme } from '../context/ThemeContext';
import CharacterListScreen from '../screens/CharacterListScreen';
import CharacterDetailScreen from '../screens/CharacterDetailScreen';
import SavedScreen from '../screens/SavedScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HeaderThemeSwitch() {
  const { isDark, toggleTheme, theme } = useTheme();

  return (
    <View style={styles.switchContainer}>
      <Text style={styles.switchIcon}>{isDark ? '🌙' : '☀️'}</Text>
      <Switch
        value={isDark}
        onValueChange={toggleTheme}
        trackColor={{ false: '#cbd5e1', true: '#475569' }}
        thumbColor={isDark ? theme.primary : '#ffffff'}
        accessibilityLabel="Karanlık tema anahtarı"
      />
    </View>
  );
}

function MainTabs() {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.headerBackground,
        },
        headerTintColor: theme.headerText,
        headerShadowVisible: false,
        headerRight: () => <HeaderThemeSwitch />,
        tabBarStyle: {
          backgroundColor: theme.tabBarBackground,
          borderTopColor: theme.border,
        },
        tabBarActiveTintColor: theme.tabBarActive,
        tabBarInactiveTintColor: theme.tabBarInactive,
      }}
    >
      <Tab.Screen
        name="CharacterList"
        component={CharacterListScreen}
        options={{
          title: 'Star Wars Ansiklopedisi',
          tabBarLabel: 'Liste',
          tabBarIcon: ({ color }) => (
            <Text style={[styles.tabIcon, { color }]}>☰</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{
          title: 'Kaydedilenler',
          tabBarLabel: 'Kaydedilenler',
          tabBarIcon: ({ color }) => (
            <Text style={[styles.tabIcon, { color }]}>★</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.headerBackground,
        },
        headerTintColor: theme.headerText,
        contentStyle: {
          backgroundColor: theme.background,
        },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CharacterDetail"
        component={CharacterDetailScreen}
        options={{
          title: 'Karakter Detayı',
          headerRight: () => <HeaderThemeSwitch />,
        }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  switchIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  tabIcon: {
    fontSize: 18,
  },
});
