import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Token {
  symbol: string;
  name: string;
  balance: number;
  usdValue: number;
  chain: string;
}

interface TokenItemProps {
  token: Token;
  onPress?: () => void;
}

export const TokenItem: React.FC<TokenItemProps> = ({ token, onPress }) => {
  const getTokenColor = (symbol: string) => {
    switch (symbol) {
      case 'USDC': return '#2775CA';
      case 'USDT': return '#26A17B';
      case 'ETH': return '#627EEA';
      default: return '#9CA3AF';
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.leftSection}>
        <View style={[styles.tokenIcon, { backgroundColor: getTokenColor(token.symbol) }]}>
          <Text style={styles.tokenSymbol}>{token.symbol.charAt(0)}</Text>
        </View>
        <View style={styles.tokenInfo}>
          <Text style={styles.tokenName}>{token.name}</Text>
          <Text style={styles.chainInfo}>{token.chain}</Text>
        </View>
      </View>
      
      <View style={styles.rightSection}>
        <Text style={styles.balance}>{token.balance.toFixed(4)}</Text>
        <Text style={styles.usdValue}>
          ${token.usdValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1C1C1C',
    padding: 16,
    borderRadius: 12,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  tokenIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  tokenSymbol: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  tokenInfo: {
    flex: 1,
  },
  tokenName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F9FAFB',
    marginBottom: 2,
  },
  chainInfo: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  balance: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F9FAFB',
    marginBottom: 2,
  },
  usdValue: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});