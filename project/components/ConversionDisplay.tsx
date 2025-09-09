import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ArrowDown } from 'lucide-react-native';

interface Token {
  symbol: string;
  name: string;
}

interface ConversionDisplayProps {
  token: Token;
  amount: number;
}

export const ConversionDisplay: React.FC<ConversionDisplayProps> = ({
  token,
  amount
}) => {
  // Mock conversion rates
  const getConversionRate = (symbol: string) => {
    switch (symbol) {
      case 'USDC': return 1620; // 1 USDC = 1620 NGN
      case 'USDT': return 1615; // 1 USDT = 1615 NGN
      case 'ETH': return 4050000; // 1 ETH = 4,050,000 NGN
      default: return 1;
    }
  };

  const rate = getConversionRate(token.symbol);
  const ngnAmount = amount * rate;
  const fee = ngnAmount * 0.015; // 1.5% fee
  const finalAmount = ngnAmount - fee;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Conversion Preview</Text>
      
      <View style={styles.conversionCard}>
        <View style={styles.amountRow}>
          <Text style={styles.amountLabel}>You're sending</Text>
          <Text style={styles.amountValue}>
            {amount.toFixed(4)} {token.symbol}
          </Text>
        </View>
        
        <View style={styles.arrowContainer}>
          <ArrowDown size={16} color="#9CA3AF" />
        </View>
        
        <View style={styles.amountRow}>
          <Text style={styles.amountLabel}>You'll receive</Text>
          <Text style={styles.amountValue}>
            ₦{finalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
        </View>
      </View>
      
      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Exchange Rate</Text>
          <Text style={styles.detailValue}>
            1 {token.symbol} = ₦{rate.toLocaleString()}
          </Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Network Fee</Text>
          <Text style={styles.detailValue}>
            ₦{fee.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Processing Time</Text>
          <Text style={styles.detailValue}>2-5 minutes</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1C1C1C',
    borderRadius: 12,
    padding: 16,
    gap: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F9FAFB',
    textAlign: 'center',
  },
  conversionCard: {
    backgroundColor: '#0B0F12',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#374151',
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  amountLabel: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  amountValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  arrowContainer: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  detailsContainer: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  detailValue: {
    fontSize: 14,
    color: '#F9FAFB',
  },
});