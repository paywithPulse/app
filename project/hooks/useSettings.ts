import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Settings {
  darkMode: boolean;
  hideBalance: boolean;
  currency: string;
  offRampToken: string;
  securityNotifications: boolean;
  transactionAlerts: boolean;
}

export const useSettings = () => {
  const [settings, setSettings] = useState<Settings>({
    darkMode: true,
    hideBalance: false,
    currency: 'USD',
    offRampToken: 'USDC',
    securityNotifications: true,
    transactionAlerts: true
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const storedSettings = await AsyncStorage.getItem('app_settings');
      if (storedSettings) {
        setSettings(JSON.parse(storedSettings));
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const updateSettings = async (newSettings: Partial<Settings>) => {
    try {
      const updatedSettings = { ...settings, ...newSettings };
      setSettings(updatedSettings);
      await AsyncStorage.setItem('app_settings', JSON.stringify(updatedSettings));
    } catch (error) {
      console.error('Failed to update settings:', error);
    }
  };

  const resetPin = async () => {
    setIsLoading(true);
    try {
      // Simulate PIN reset process
      await new Promise(resolve => setTimeout(resolve, 2000));
    } finally {
      setIsLoading(false);
    }
  };

  const setupRecovery = async () => {
    setIsLoading(true);
    try {
      // Simulate recovery setup process
      await new Promise(resolve => setTimeout(resolve, 2000));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.multiRemove([
        'wallet',
        'savings_goals',
        'card_data',
        'app_settings'
      ]);
      // In a real app, this would trigger navigation to login screen
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  };

  return {
    settings,
    isLoading,
    updateSettings,
    resetPin,
    setupRecovery,
    logout
  };
};