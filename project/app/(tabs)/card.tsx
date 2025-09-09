import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CreditCard, Truck, Shield, RotateCcw, Lock, Clock as Unlock, MapPin } from 'lucide-react-native';
import { useCard } from '@/hooks/useCard';
import { CardVisual } from '@/components/CardVisual';
import { DeliveryTracker } from '@/components/DeliveryTracker';
import { ActionButton } from '@/components/ActionButton';

export default function CardTab() {
  const { cardData, requestCard, freezeCard, unfreezeCard, resetPin, trackDelivery } = useCard();
  const [isLoading, setIsLoading] = useState(false);

  const handleRequestCard = async () => {
    setIsLoading(true);
    try {
      await requestCard();
      Alert.alert('Success', 'Card request submitted successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to request card');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFreezeCard = async () => {
    Alert.alert(
      'Freeze Card',
      'Are you sure you want to freeze your card? You can unfreeze it anytime.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Freeze',
          style: 'destructive',
          onPress: async () => {
            setIsLoading(true);
            try {
              await freezeCard();
              Alert.alert('Success', 'Card frozen successfully');
            } catch (error) {
              Alert.alert('Error', 'Failed to freeze card');
            } finally {
              setIsLoading(false);
            }
          }
        }
      ]
    );
  };

  const handleUnfreezeCard = async () => {
    setIsLoading(true);
    try {
      await unfreezeCard();
      Alert.alert('Success', 'Card unfrozen successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to unfreeze card');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPin = async () => {
    Alert.alert(
      'Reset PIN',
      'Are you sure you want to reset your card PIN? You will receive a new PIN via SMS.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          onPress: async () => {
            setIsLoading(true);
            try {
              await resetPin();
              Alert.alert('Success', 'PIN reset initiated. Check your SMS for the new PIN.');
            } catch (error) {
              Alert.alert('Error', 'Failed to reset PIN');
            } finally {
              setIsLoading(false);
            }
          }
        }
      ]
    );
  };

  const handleTrackDelivery = () => {
    Alert.alert('Track Delivery', 'Delivery tracking would open here');
  };

  const renderCardNotRequested = () => (
    <View style={styles.centerContent}>
      <CreditCard size={64} color="#9CA3AF" />
      <Text style={styles.centerTitle}>Get Your APM Card</Text>
      <Text style={styles.centerDescription}>
        Request your physical APM card to spend crypto at any ATM or POS terminal worldwide.
      </Text>
      <TouchableOpacity 
        style={styles.primaryButton}
        onPress={handleRequestCard}
        disabled={isLoading}
      >
        <Text style={styles.primaryButtonText}>
          {isLoading ? 'Processing...' : 'Request Card'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderCardRequested = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Card Visual */}
      <View style={styles.cardContainer}>
        <CardVisual 
          cardNumber="**** **** **** 1234"
          holderName="PULSE USER"
          status={cardData.status}
        />
      </View>

      {/* Status */}
      <View style={styles.statusContainer}>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(cardData.status) }]}>
          <Text style={styles.statusText}>{cardData.status.toUpperCase()}</Text>
        </View>
      </View>

      {/* Delivery Tracking */}
      {cardData.status === 'shipped' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Status</Text>
          <DeliveryTracker deliveryData={cardData.delivery} />
          <TouchableOpacity style={styles.trackButton} onPress={handleTrackDelivery}>
            <MapPin size={16} color="#3B82F6" />
            <Text style={styles.trackButtonText}>Track Package</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Card Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Card Actions</Text>
        <View style={styles.actionsGrid}>
          {cardData.status === 'active' && (
            <>
              <ActionButton
                icon={cardData.frozen ? Unlock : Lock}
                label={cardData.frozen ? 'Unfreeze Card' : 'Freeze Card'}
                onPress={cardData.frozen ? handleUnfreezeCard : handleFreezeCard}
                color={cardData.frozen ? '#22D3EE' : '#EF4444'}
                disabled={isLoading}
              />
              <ActionButton
                icon={RotateCcw}
                label="Reset PIN"
                onPress={handleResetPin}
                color="#9CA3AF"
                disabled={isLoading}
              />
            </>
          )}
        </View>
      </View>

      {/* Card Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Card Information</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Card Type</Text>
            <Text style={styles.infoValue}>APM Debit Card</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Network</Text>
            <Text style={styles.infoValue}>Mastercard</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Daily Limit</Text>
            <Text style={styles.infoValue}>$5,000</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Monthly Limit</Text>
            <Text style={styles.infoValue}>$50,000</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>APM Card</Text>
        <Text style={styles.subtitle}>Your crypto-to-fiat bridge</Text>
      </View>

      {!cardData.requested ? renderCardNotRequested() : renderCardRequested()}
    </SafeAreaView>
  );
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return '#10B981';
    case 'frozen': return '#EF4444';
    case 'shipped': return '#3B82F6';
    case 'requested': return '#F59E0B';
    default: return '#9CA3AF';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F12',
  },
  header: {
    padding: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  centerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F9FAFB',
    marginTop: 24,
    marginBottom: 12,
  },
  centerDescription: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 32,
  },
  primaryButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    minWidth: 160,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  cardContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  statusContainer: {
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F9FAFB',
    marginBottom: 16,
  },
  trackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#1C1C1C',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  trackButtonText: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '500',
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  infoCard: {
    backgroundColor: '#1C1C1C',
    borderRadius: 12,
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  infoLabel: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F9FAFB',
  },
});