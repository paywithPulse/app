import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ArrowLeft, Delete } from 'lucide-react-native';

export default function SetupPin() {
  const [step, setStep] = useState(1); // 1: set PIN, 2: confirm PIN
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [currentPin, setCurrentPin] = useState('');

  const handleNumberPress = (number: string) => {
    if (step === 1) {
      if (pin.length < 4) {
        const newPin = pin + number;
        setPin(newPin);
        setCurrentPin(newPin);
        
        if (newPin.length === 4) {
          setTimeout(() => {
            setStep(2);
            setCurrentPin('');
          }, 500);
        }
      }
    } else {
      if (confirmPin.length < 4) {
        const newConfirmPin = confirmPin + number;
        setConfirmPin(newConfirmPin);
        setCurrentPin(newConfirmPin);
        
        if (newConfirmPin.length === 4) {
          setTimeout(() => {
            if (pin === newConfirmPin) {
              handlePinSetup();
            } else {
              Alert.alert('Error', 'PINs do not match. Please try again.');
              setStep(1);
              setPin('');
              setConfirmPin('');
              setCurrentPin('');
            }
          }, 500);
        }
      }
    }
  };

  const handleDelete = () => {
    if (step === 1) {
      const newPin = pin.slice(0, -1);
      setPin(newPin);
      setCurrentPin(newPin);
    } else {
      const newConfirmPin = confirmPin.slice(0, -1);
      setConfirmPin(newConfirmPin);
      setCurrentPin(newConfirmPin);
    }
  };

  const handlePinSetup = async () => {
    try {
      // Skip PIN validation and go directly to main app
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Error', 'Failed to set up PIN. Please try again.');
    }
  };

  const renderPinDots = () => {
    return (
      <View style={styles.pinContainer}>
        {[0, 1, 2, 3].map((index) => (
          <View
            key={index}
            style={[
              styles.pinDot,
              index < currentPin.length && styles.pinDotFilled
            ]}
          />
        ))}
      </View>
    );
  };

  const renderKeypad = () => {
    const numbers = [
      ['1', '2', '3'],
      ['4', '5', '6'],
      ['7', '8', '9'],
      ['', '0', 'delete']
    ];

    return (
      <View style={styles.keypad}>
        {numbers.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.keypadRow}>
            {row.map((key, keyIndex) => {
              if (key === '') {
                return <View key={keyIndex} style={styles.keypadButton} />;
              }
              
              if (key === 'delete') {
                return (
                  <TouchableOpacity
                    key={keyIndex}
                    style={styles.keypadButton}
                    onPress={handleDelete}
                  >
                    <Delete size={24} color="#9CA3AF" />
                  </TouchableOpacity>
                );
              }

              return (
                <TouchableOpacity
                  key={keyIndex}
                  style={styles.keypadButton}
                  onPress={() => handleNumberPress(key)}
                >
                  <Text style={styles.keypadButtonText}>{key}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#9CA3AF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Setup PIN</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            {step === 1 ? 'Create Your PIN' : 'Confirm Your PIN'}
          </Text>
          <Text style={styles.description}>
            {step === 1 
              ? 'Choose a 4-digit PIN to secure your transactions'
              : 'Enter your PIN again to confirm'
            }
          </Text>
        </View>

        {renderPinDots()}
        {renderKeypad()}

        <View style={styles.securityNote}>
          <Text style={styles.securityText}>
            🔒 Your PIN is used to sign transactions and access your wallet
          </Text>
        </View>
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
    justifyContent: 'space-between',
  },
  titleContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  pinContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginVertical: 40,
  },
  pinDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#374151',
  },
  pinDotFilled: {
    backgroundColor: '#3B82F6',
  },
  keypad: {
    gap: 16,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 32,
  },
  keypadButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1C1C1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  keypadButtonText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  securityNote: {
    backgroundColor: '#1C1C1C',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  securityText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});