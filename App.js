import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ActivityIndicator, View, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import YouTubeScreen from './screens/YouTubeScreen';
import InstagramScreen from './screens/InstagramScreen';

const Tab = createBottomTabNavigator();

const DEFAULT_SETTINGS = {
  youtube: {
    showHomeFeed: false,
    showSubscriptions: true,
    showShorts: false,
    showComments: true,
    showRecommended: false,
  },
  instagram: {
    showFeed: false,
    showExplore: false,
    showReels: false,
    showSuggestions: false,
  },
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem('freed_settings');
        if (saved) setSettings(JSON.parse(saved));
      } catch (e) {
        console.log('Error cargando ajustes:', e);
      } finally {
        setLoaded(true);
      }
    };
    loadSettings();
  }, []);

  if (!loaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#000',
          tabBarInactiveTintColor: '#999',
          tabBarShowLabel: false,
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopColor: '#eee',
            height: 56,
          },
        }}
      >
        <Tab.Screen
          name="YouTube"
          options={{
            tabBarIcon: ({ focused }) => (
              <Image
                source={require('./assets/youtube.png')}
                style={{ width: 32, height: 32, opacity: focused ? 1 : 0.4 }}
                resizeMode="contain"
              />
            ),
          }}
        >
          {() => <YouTubeScreen settings={settings.youtube} />}
        </Tab.Screen>

        <Tab.Screen
          name="Instagram"
          options={{
            tabBarIcon: ({ focused }) => (
              <Image
                source={require('./assets/instagram.png')}
                style={{ width: 28, height: 28, opacity: focused ? 1 : 0.4 }}
                resizeMode="contain"
              />
            ),
          }}
        >
          {() => <InstagramScreen settings={settings.instagram} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}