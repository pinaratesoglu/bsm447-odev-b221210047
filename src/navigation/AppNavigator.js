import React, { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CharacterListScreen from '../screens/CharacterListScreen';
import CharacterDetailScreen from '../screens/CharacterDetailScreen';
import SavedScreen from '../screens/SavedScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Sonraki adımda ThemeContext'e bağlanacak geçici tema anahtarı
function HeaderThemeSwitch() {
  const [isDark, setIsDark] = useState(false);

  return (
    <View style={styles.switchContainer}>
      <Text style={styles.switchIcon}>{isDark ? '🌙' : '☀️'}</Text>
      <Switch
        value={isDark}
        onValueChange={setIsDark}
        accessibilityLabel="Karanlık tema anahtarı"
      />
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerRight: () => <HeaderThemeSwitch />,
        tabBarActiveTintColor: '#1f2937',
        tabBarInactiveTintColor: '#9ca3af',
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
  return (
    <Stack.Navigator>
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
