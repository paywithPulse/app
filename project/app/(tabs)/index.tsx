import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Eye, EyeOff, Send, ArrowDownToLine, ExternalLink, Snowflake, RefreshCw } from 'lucide-react-native';
import { useWallet } from '@/hooks/useWallet';
import { WalletCard } from '@/components/WalletCard';
import { TokenItem } from '@/components/TokenItem';
import { TransactionItem } from '@/components/TransactionItem';
import { CardStatusBanner } from '@/components/CardStatusBanner';
import { ActionButton } from '@/components/ActionButton';
import { router } from 'expo-router';

export default function HomeTab() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { wallet, balance, tokens, transactions, cardStatus, refreshWallet } = useWallet();

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshWallet();
    setIsRefreshing(false);
  };

  const handleSend = () => {
    Alert.alert('Send', 'Send functionality would open here');
  };

  const handleReceive = () => {
    Alert.alert('Receive', 'Receive screen would open here');
  };

  const handleExplorer = () => {
    Alert.alert('Explorer', 'Blockchain explorer would open here');
  };

  const handleFreezeCard = () => {
    Alert.alert('Freeze Card', 'Card freeze functionality would execute here');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning</Text>
            <Text style={styles.tagline}>Bankless, Borderless, and Always On.</Text>
          </View>
          <TouchableOpacity onPress={handleRefresh} style={styles.refreshButton}>
            <RefreshCw size={20} color="#9CA3AF" style={{ opacity: isRefreshing ? 0.5 : 1 }} />
          </TouchableOpacity>
        </View>

        {/* Balance Card */}
        <WalletCard 
          balance={balance}
          balanceVisible={balanceVisible}
          onToggleBalance={() => setBalanceVisible(!balanceVisible)}
        />

        {/* Card Status */}
        <CardStatusBanner status={cardStatus} onAction={handleFreezeCard} />

        {/* Quick Actions */}
        <View style={styles.actionsContainer}>
          <ActionButton 
            icon={Send} 
            label="Send" 
            onPress={handleSend}
            color="#3B82F6"
          />
          <ActionButton 
            icon={ArrowDownToLine} 
            label="Receive" 
            onPress={handleReceive}
            color="#22D3EE"
          />
          <ActionButton 
            icon={ExternalLink} 
            label="Explorer" 
            onPress={handleExplorer}
            color="#9CA3AF"
          />
          <ActionButton 
            icon={Snowflake} 
            label="Freeze Card" 
            onPress={handleFreezeCard}
            color="#EF4444"
          />
        </View>

        {/* Tokens */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Assets</Text>
          <View style={styles.tokenList}>
            {tokens.map((token, index) => (
              <TokenItem key={index} token={token} />
            ))}
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.transactionList}>
            {transactions.length > 0 ? (
              transactions.map((transaction, index) => (
                <TransactionItem key={index} transaction={transaction} />
              ))
            ) : (
              <Text style={styles.emptyText}>No recent transactions</Text>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F12',
  },
  setupContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  setupText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 8,
  },
  setupSubtext: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 32,
  },
  setupButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  setupButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 4,
  },
  tagline: {
    fontSize: 14,
    color: '#22D3EE',
    fontWeight: '500',
  },
  refreshButton: {
    padding: 8,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    marginBottom: 32,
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
  tokenList: {
    gap: 12,
  },
  transactionList: {
    gap: 12,
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
    paddingVertical: 24,
  },
});