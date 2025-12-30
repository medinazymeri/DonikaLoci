import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import HomeStackNavigator from './HomeStackNavigator';
import PortfolioStackNavigator from './PortfolioStackNavigator';
import BioScreen from '../screens/BioScreen';
import ContactScreen from '../screens/ContactScreen';
import FavoritesStackNavigator from './FavoritesStackNavigator';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const { theme } = useTheme();

  const TabIcon = ({ name, focused }) => (
    <View style={{ alignItems: 'center', justifyContent: 'center', height: 24 }}>
      <Text
        style={{
          fontSize: 20,
          color: focused ? theme.colors.accent : theme.colors.textLight,
        }}
      >
        {name}
      </Text>
    </View>
  );

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.backgroundLight,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textLight,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          marginTop: 4,
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon name="🏠" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Portfolio"
        component={PortfolioStackNavigator}
        options={{
          tabBarLabel: 'Portfolio',
          tabBarIcon: ({ focused }) => <TabIcon name="🎨" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Bio"
        component={BioScreen}
        options={{
          tabBarLabel: 'Bio',
          tabBarIcon: ({ focused }) => <TabIcon name="👤" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesStackNavigator}
        options={{
          tabBarLabel: 'Favorites',
          tabBarIcon: ({ focused }) => <TabIcon name="❤" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Contact"
        component={ContactScreen}
        options={{
          tabBarLabel: 'Contact',
          tabBarIcon: ({ focused }) => <TabIcon name="✉" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ focused }) => <TabIcon name="⚙" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
