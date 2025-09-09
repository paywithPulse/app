import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Eye, EyeOff } from 'lucide-react-native';

interface WalletCardProps {
  balance: number;
  balanceVisible: boolean;
  onToggleBalance: () => void;
}

export const WalletCard: React.FC<WalletCardProps> = ({
  balance,
  balanceVisible,
  onToggleBalance
}) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#3B82F6', '#22D3EE']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.label}>Total Balance</Text>
          <TouchableOpacity onPress={onToggleBalance} style={styles.toggleButton}>
            {balanceVisible ? (
              <Eye size={20} color="#FFFFFF" />
            ) : (
              <EyeOff size={20} color="#FFFFFF" />
            )}
          </TouchableOpacity>
        </View>
        
        <Text style={styles.balance}>
          {balanceVisible ? `$${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
        </Text>
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>USD</Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  gradient: {
    borderRadius: 20,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  toggleButton: {
    padding: 4,
  },
  balance: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
  },
});