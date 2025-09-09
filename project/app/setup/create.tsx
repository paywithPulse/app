import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Eye, EyeOff, Copy, CircleCheck as CheckCircle, ArrowLeft } from 'lucide-react-native';
import { useWallet } from '@/hooks/useWallet';

export default function CreateWallet() {
  const [step, setStep] = useState(1);
  const [mnemonic, setMnemonic] = useState('');
  const [mnemonicVisible, setMnemonicVisible] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [mnemonicCopied, setMnemonicCopied] = useState(false);
  const { createWallet } = useWallet();

  const handleCreateWallet = async () => {
    setIsCreating(true);
    try {
      // Skip actual wallet creation, just show mock mnemonic
      const mockMnemonic = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';
      setMnemonic(mockMnemonic);
      setStep(2);
    } catch (error) {
      Alert.alert('Error', 'Failed to create wallet. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  const handleCopyMnemonic = () => {
    // In a real app, this would copy to clipboard
    setMnemonicCopied(true);
    Alert.alert('Copied', 'Seed phrase copied to clipboard');
    setTimeout(() => setMnemonicCopied(false), 2000);
  };

  const handleContinue = () => {
    // Skip PIN setup and go directly to main app
    router.replace('/(tabs)');
  };

  const renderStep1 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Create New Wallet</Text>
      <Text style={styles.stepDescription}>
        We'll generate a secure 12-word seed phrase for your new wallet. This phrase is the only way to recover your wallet, so keep it safe.
      </Text>

      <View style={styles.warningCard}>
        <Text style={styles.warningTitle}>⚠️ Important Security Notice</Text>
        <Text style={styles.warningText}>
          • Never share your seed phrase with anyone{'\n'}
          • Store it in a secure location{'\n'}
          • Pulse cannot recover your wallet if you lose it{'\n'}
          • You are fully responsible for your funds
        </Text>
      </View>

      <TouchableOpacity 
        style={[styles.primaryButton, isCreating && styles.primaryButtonDisabled]}
        onPress={handleCreateWallet}
        disabled={isCreating}
      >
        <Text style={styles.primaryButtonText}>
          {isCreating ? 'Generating Wallet...' : 'Generate Wallet'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Your Seed Phrase</Text>
      <Text style={styles.stepDescription}>
        Write down these 12 words in order and store them safely. You'll need them to recover your wallet.
      </Text>

      <View style={styles.mnemonicContainer}>
        <View style={styles.mnemonicHeader}>
          <Text style={styles.mnemonicTitle}>Seed Phrase</Text>
          <TouchableOpacity 
            style={styles.toggleButton}
            onPress={() => setMnemonicVisible(!mnemonicVisible)}
          >
            {mnemonicVisible ? (
              <EyeOff size={20} color="#9CA3AF" />
            ) : (
              <Eye size={20} color="#9CA3AF" />
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.mnemonicGrid}>
          {(mnemonicVisible ? mnemonic.split(' ') : Array(12).fill('•••••')).map((word, index) => (
            <View key={index} style={styles.wordCard}>
              <Text style={styles.wordNumber}>{index + 1}</Text>
              <Text style={styles.wordText}>{word}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity 
          style={[styles.copyButton, mnemonicCopied && styles.copyButtonSuccess]}
          onPress={handleCopyMnemonic}
        >
          {mnemonicCopied ? (
            <CheckCircle size={16} color="#10B981" />
          ) : (
            <Copy size={16} color="#3B82F6" />
          )}
          <Text style={[styles.copyButtonText, mnemonicCopied && styles.copyButtonTextSuccess]}>
            {mnemonicCopied ? 'Copied!' : 'Copy to Clipboard'}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={[styles.primaryButton, !mnemonicCopied && styles.primaryButtonDisabled]}
        onPress={handleContinue}
        disabled={!mnemonicCopied}
      >
        <Text style={styles.primaryButtonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => step === 1 ? router.back() : setStep(1)}
        >
          <ArrowLeft size={24} color="#9CA3AF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Step {step} of 2</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {step === 1 ? renderStep1() : renderStep2()}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
  },
  stepContent: {
    padding: 24,
    gap: 24,
  },
  stepTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F9FAFB',
    textAlign: 'center',
  },
  stepDescription: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 24,
  },
  warningCard: {
    backgroundColor: '#FEF3C7',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F59E0B',
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#92400E',
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
  },
  mnemonicContainer: {
    backgroundColor: '#1C1C1C',
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },
  mnemonicHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mnemonicTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  toggleButton: {
    padding: 4,
  },
  mnemonicGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  wordCard: {
    width: '31%',
    backgroundColor: '#374151',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    gap: 4,
  },
  wordNumber: {
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  wordText: {
    fontSize: 14,
    color: '#F9FAFB',
    fontWeight: '500',
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 12,
    backgroundColor: '#3B82F620',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  copyButtonSuccess: {
    backgroundColor: '#10B98120',
    borderColor: '#10B981',
  },
  copyButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#3B82F6',
  },
  copyButtonTextSuccess: {
    color: '#10B981',
  },
  primaryButton: {
    backgroundColor: '#3B82F6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});