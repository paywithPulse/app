import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowUpRight, CreditCard, Smartphone, ChevronDown, Calculator } from 'lucide-react-native';
import { useWallet } from '@/hooks/useWallet';
import { TokenSelector } from '@/components/TokenSelector';
import { ChainSelector } from '@/components/ChainSelector';
import { ConversionDisplay } from '@/components/ConversionDisplay';

export default function SpendTab() {
  const [activeMethod, setActiveMethod] = useState<'manual' | 'card'>('manual');
  const [selectedToken, setSelectedToken] = useState(null);
  const [selectedChain, setSelectedChain] = useState(null);
  const [amount, setAmount] = useState('');
  const [ngnAccount, setNgnAccount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const { tokens, executeOffRamp } = useWallet();

  const handleManualOffRamp = async () => {
    if (!selectedToken || !selectedChain || !amount || !ngnAccount) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsProcessing(true);
    try {
      await executeOffRamp({
        token: selectedToken,
        chain: selectedChain,
        amount: parseFloat(amount),
        ngnAccount,
        method: 'manual'
      });
      Alert.alert('Success', 'Off-ramp completed successfully');
    } catch (error) {
      Alert.alert('Error', 'Off-ramp failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const renderManualOffRamp = () => (
    <View style={styles.methodContainer}>
      <Text style={styles.methodTitle}>Manual Off-Ramp</Text>
      <Text style={styles.methodDescription}>
        Convert your crypto to NGN directly to your bank account
      </Text>

      <View style={styles.formContainer}>
        <TokenSelector 
          tokens={tokens}
          selectedToken={selectedToken}
          onSelect={setSelectedToken}
        />

        <ChainSelector 
          selectedChain={selectedChain}
          onSelect={setSelectedChain}
        />

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Amount</Text>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            placeholder="0.00"
            placeholderTextColor="#6B7280"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>NGN Account Number</Text>
          <TextInput
            style={styles.input}
            value={ngnAccount}
            onChangeText={setNgnAccount}
            placeholder="1234567890"
            placeholderTextColor="#6B7280"
            keyboardType="numeric"
            maxLength={10}
          />
        </View>

        {selectedToken && amount && (
          <ConversionDisplay 
            token={selectedToken}
            amount={parseFloat(amount) || 0}
          />
        )}

        <TouchableOpacity 
          style={[styles.actionButton, isProcessing && styles.actionButtonDisabled]} 
          onPress={handleManualOffRamp}
          disabled={isProcessing}
        >
          <ArrowUpRight size={20} color="#FFFFFF" />
          <Text style={styles.actionButtonText}>
            {isProcessing ? 'Processing...' : 'Execute Off-Ramp'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderCardOffRamp = () => (
    <View style={styles.methodContainer}>
      <Text style={styles.methodTitle}>APM Card Off-Ramp</Text>
      <Text style={styles.methodDescription}>
        Use your APM card at any ATM or POS terminal
      </Text>

      <View style={styles.cardInstructions}>
        <View style={styles.instructionStep}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>1</Text>
          </View>
          <Text style={styles.stepText}>Insert your APM card at ATM or POS</Text>
        </View>

        <View style={styles.instructionStep}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>2</Text>
          </View>
          <Text style={styles.stepText}>Enter your 4-digit PIN</Text>
        </View>

        <View style={styles.instructionStep}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>3</Text>
          </View>
          <Text style={styles.stepText}>System automatically selects best token/chain</Text>
        </View>

        <View style={styles.instructionStep}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>4</Text>
          </View>
          <Text style={styles.stepText}>PIN signs transaction, fiat is released</Text>
        </View>
      </View>

      <View style={styles.cardNote}>
        <Text style={styles.cardNoteText}>
          💡 The system will automatically aggregate funds from multiple chains if needed
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Spend</Text>
          <Text style={styles.subtitle}>Off-ramp your crypto to fiat</Text>
        </View>

        {/* Method Toggle */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity 
            style={[styles.toggleButton, activeMethod === 'manual' && styles.toggleButtonActive]}
            onPress={() => setActiveMethod('manual')}
          >
            <Smartphone size={16} color={activeMethod === 'manual' ? '#FFFFFF' : '#9CA3AF'} />
            <Text style={[styles.toggleText, activeMethod === 'manual' && styles.toggleTextActive]}>
              Manual
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.toggleButton, activeMethod === 'card' && styles.toggleButtonActive]}
            onPress={() => setActiveMethod('card')}
          >
            <CreditCard size={16} color={activeMethod === 'card' ? '#FFFFFF' : '#9CA3AF'} />
            <Text style={[styles.toggleText, activeMethod === 'card' && styles.toggleTextActive]}>
              APM Card
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        {activeMethod === 'manual' ? renderManualOffRamp() : renderCardOffRamp()}
      </ScrollView>
    </SafeAreaView>
  );
}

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
  toggleContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: '#1C1C1C',
    borderRadius: 12,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  toggleButtonActive: {
    backgroundColor: '#3B82F6',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  methodContainer: {
    paddingHorizontal: 24,
  },
  methodTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#F9FAFB',
    marginBottom: 8,
  },
  methodDescription: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 24,
  },
  formContainer: {
    gap: 20,
  },
  inputContainer: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#F9FAFB',
  },
  input: {
    backgroundColor: '#1C1C1C',
    borderWidth: 1,
    borderColor: '#374151',
    borderRadius: 12,
    padding: 16,
    color: '#F9FAFB',
    fontSize: 16,
  },
  actionButton: {
    backgroundColor: '#3B82F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 8,
  },
  actionButtonDisabled: {
    opacity: 0.5,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  cardInstructions: {
    gap: 16,
  },
  instructionStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#22D3EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    color: '#0B0F12',
    fontSize: 14,
    fontWeight: '700',
  },
  stepText: {
    flex: 1,
    color: '#F9FAFB',
    fontSize: 14,
  },
  cardNote: {
    backgroundColor: '#1C1C1C',
    padding: 16,
    borderRadius: 12,
    borderColor: '#22D3EE',
    borderWidth: 1,
    marginTop: 24,
  },
  cardNoteText: {
    color: '#22D3EE',
    fontSize: 14,
  },
});