import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CreditCard } from 'lucide-react-native';

interface CardVisualProps {
  cardNumber: string;
  holderName: string;
  status: 'requested' | 'shipped' | 'active' | 'frozen';
}

export const CardVisual: React.FC<CardVisualProps> = ({
  cardNumber,
  holderName,
  status
}) => {
  const getCardGradient = (status: string) => {
    switch (status) {
      case 'active':
        return ['#3B82F6', '#22D3EE'];
      case 'frozen':
        return ['#6B7280', '#9CA3AF'];
      case 'shipped':
        return ['#F59E0B', '#F97316'];
      default:
        return ['#374151', '#4B5563'];
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={getCardGradient(status)}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.brandText}>PULSE</Text>
          <View style={styles.chipContainer}>
            <View style={styles.chip} />
          </View>
        </View>

        <View style={styles.cardNumber}>
          <Text style={styles.numberText}>{cardNumber}</Text>
        </View>

        <View style={styles.cardFooter}>
          <View style={styles.holderSection}>
            <Text style={styles.holderLabel}>CARDHOLDER</Text>
            <Text style={styles.holderName}>{holderName}</Text>
          </View>
          <View style={styles.networkSection}>
            <CreditCard size={32} color="#FFFFFF" />
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  card: {
    width: 320,
    height: 200,
    borderRadius: 16,
    padding: 24,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  chipContainer: {
    width: 48,
    height: 36,
    backgroundColor: '#FFFFFF20',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chip: {
    width: 32,
    height: 24,
    backgroundColor: '#FFFFFF40',
    borderRadius: 4,
  },
  cardNumber: {
    alignItems: 'center',
  },
  numberText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  holderSection: {
    flex: 1,
  },
  holderLabel: {
    fontSize: 10,
    color: '#FFFFFF',
    opacity: 0.8,
    marginBottom: 4,
    letterSpacing: 1,
  },
  holderName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  networkSection: {
    opacity: 0.9,
  },
});