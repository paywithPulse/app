import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CreditCard, Shield, TriangleAlert as AlertTriangle } from 'lucide-react-native';

interface CardStatusBannerProps {
  status: 'active' | 'frozen' | 'not-requested';
  onAction: () => void;
}

export const CardStatusBanner: React.FC<CardStatusBannerProps> = ({ status, onAction }) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'active':
        return {
          icon: CreditCard,
          text: 'APM Card is Active',
          subtext: 'Ready to use at ATMs and POS terminals',
          color: '#10B981',
          backgroundColor: '#10B98120',
          actionText: 'Freeze Card'
        };
      case 'frozen':
        return {
          icon: Shield,
          text: 'APM Card is Frozen',
          subtext: 'Card transactions are blocked for security',
          color: '#EF4444',
          backgroundColor: '#EF444420',
          actionText: 'Unfreeze Card'
        };
      case 'not-requested':
        return {
          icon: AlertTriangle,
          text: 'No APM Card',
          subtext: 'Request your card to spend crypto at ATMs',
          color: '#F59E0B',
          backgroundColor: '#F59E0B20',
          actionText: 'Request Card'
        };
      default:
        return {
          icon: CreditCard,
          text: 'APM Card',
          subtext: '',
          color: '#9CA3AF',
          backgroundColor: '#9CA3AF20',
          actionText: 'Action'
        };
    }
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;

  return (
    <View style={[styles.container, { backgroundColor: config.backgroundColor }]}>
      <View style={styles.leftSection}>
        <View style={[styles.iconContainer, { backgroundColor: config.color + '40' }]}>
          <Icon size={16} color={config.color} />
        </View>
        <View style={styles.textSection}>
          <Text style={styles.statusText}>{config.text}</Text>
          <Text style={styles.subtextText}>{config.subtext}</Text>
        </View>
      </View>
      
      <TouchableOpacity 
        style={[styles.actionButton, { borderColor: config.color }]}
        onPress={onAction}
      >
        <Text style={[styles.actionText, { color: config.color }]}>
          {config.actionText}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 24,
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textSection: {
    flex: 1,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F9FAFB',
    marginBottom: 2,
  },
  subtextText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
  },
});