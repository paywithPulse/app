import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useWallet } from '@/hooks/useWallet';

export default function ImportWallet() {
  const [mnemonic, setMnemonic] = useState('');
  const [isImporting, setIsImporting] = useState(false);
  const { importWallet } = useWallet();

  const handleImportWallet = async () => {
    setIsImporting(true);
    try {
      // Skip validation and go directly to main app
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setIsImporting(false);
    }
  };

  const handlePaste = () => {
    // In a real app, this would paste from clipboard
    Alert.alert('Paste', 'Clipboard functionality would work here');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#9CA3AF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Import Wallet</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Import Existing Wallet</Text>
        <Text style={styles.description}>
          Enter your 12 or 24 word seed phrase to restore your wallet. Make sure you're in a private location.
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Seed Phrase</Text>
          <TextInput
            style={styles.textInput}
            value={mnemonic}
            onChangeText={setMnemonic}
            placeholder="Enter your seed phrase separated by spaces"
            placeholderTextColor="#6B7280"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            autoCapitalize="none"
            autoCorrect={false}
          />
          <TouchableOpacity style={styles.pasteButton} onPress={handlePaste}>
            <Text style={styles.pasteButtonText}>Paste</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.securityNote}>
          <Text style={styles.securityTitle}>🔒 Security Reminder</Text>
          <Text style={styles.securityText}>
            • Never share your seed phrase with anyone{'\n'}
            • Make sure you're in a private location{'\n'}
            • Double-check each word for accuracy
          </Text>
        </View>

        <TouchableOpacity 
          style={[styles.primaryButton, isImporting && styles.primaryButtonDisabled]}
          onPress={handleImportWallet}
          disabled={isImporting}
        >
          <Text style={styles.primaryButtonText}>
            {isImporting ? 'Importing Wallet...' : 'Import Wallet'}
          </Text>
        </TouchableOpacity>
      </View>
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
    padding: 24,
    gap: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F9FAFB',
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 24,
  },
  inputContainer: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#F9FAFB',
  },
  textInput: {
    backgroundColor: '#1C1C1C',
    borderWidth: 1,
    borderColor: '#374151',
    borderRadius: 12,
    padding: 16,
    color: '#F9FAFB',
    fontSize: 16,
    minHeight: 120,
  },
  pasteButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#3B82F620',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3B82F6',
    marginTop: 8,
  },
  pasteButtonText: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '500',
  },
  securityNote: {
    backgroundColor: '#1C1C1C',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#374151',
  },
  securityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F9FAFB',
    marginBottom: 8,
  },
  securityText: {
    fontSize: 12,
    color: '#9CA3AF',
    lineHeight: 18,
  },
  primaryButton: {
    backgroundColor: '#3B82F6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 'auto',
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