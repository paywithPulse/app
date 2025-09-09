import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface CardData {
  requested: boolean;
  status: 'requested' | 'shipped' | 'active' | 'frozen';
  frozen: boolean;
  delivery?: {
    trackingNumber: string;
    status: string;
    estimatedDelivery: Date;
    currentLocation: string;
  };
}

export const useCard = () => {
  const [cardData, setCardData] = useState<CardData>({
    requested: false,
    status: 'requested',
    frozen: false
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadCardData();
  }, []);

  const loadCardData = async () => {
    try {
      const storedCardData = await AsyncStorage.getItem('card_data');
      if (storedCardData) {
        const parsedData = JSON.parse(storedCardData);
        if (parsedData.delivery?.estimatedDelivery) {
          parsedData.delivery.estimatedDelivery = new Date(parsedData.delivery.estimatedDelivery);
        }
        setCardData(parsedData);
      } else {
        // Mock card data for demo
        const mockCardData: CardData = {
          requested: true,
          status: 'active',
          frozen: false,
          delivery: {
            trackingNumber: 'PUL123456789',
            status: 'Delivered',
            estimatedDelivery: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            currentLocation: 'Delivered to your address'
          }
        };
        setCardData(mockCardData);
        await AsyncStorage.setItem('card_data', JSON.stringify(mockCardData));
      }
    } catch (error) {
      console.error('Failed to load card data:', error);
    }
  };

  const requestCard = async () => {
    setIsLoading(true);
    try {
      const updatedCardData: CardData = {
        requested: true,
        status: 'requested',
        frozen: false
      };
      
      setCardData(updatedCardData);
      await AsyncStorage.setItem('card_data', JSON.stringify(updatedCardData));
      
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));
    } finally {
      setIsLoading(false);
    }
  };

  const freezeCard = async () => {
    setIsLoading(true);
    try {
      const updatedCardData = {
        ...cardData,
        frozen: true
      };
      
      setCardData(updatedCardData);
      await AsyncStorage.setItem('card_data', JSON.stringify(updatedCardData));
      
      await new Promise(resolve => setTimeout(resolve, 1000));
    } finally {
      setIsLoading(false);
    }
  };

  const unfreezeCard = async () => {
    setIsLoading(true);
    try {
      const updatedCardData = {
        ...cardData,
        frozen: false
      };
      
      setCardData(updatedCardData);
      await AsyncStorage.setItem('card_data', JSON.stringify(updatedCardData));
      
      await new Promise(resolve => setTimeout(resolve, 1000));
    } finally {
      setIsLoading(false);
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

  const trackDelivery = async () => {
    // In a real app, this would fetch delivery status from the shipping provider
    return cardData.delivery;
  };

  return {
    cardData,
    isLoading,
    requestCard,
    freezeCard,
    unfreezeCard,
    resetPin,
    trackDelivery
  };
};