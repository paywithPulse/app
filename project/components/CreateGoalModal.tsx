import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Modal, 
  TextInput, 
  TouchableOpacity, 
  ScrollView,
  Switch
} from 'react-native';
import { X } from 'lucide-react-native';

interface CreateGoalModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (goalData: any) => void;
}

export const CreateGoalModal: React.FC<CreateGoalModalProps> = ({
  visible,
  onClose,
  onSubmit
}) => {
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [autoDeductEnabled, setAutoDeductEnabled] = useState(false);
  const [autoDeductAmount, setAutoDeductAmount] = useState('');
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  const handleSubmit = () => {
    if (!name || !targetAmount || !deadline) return;

    const goalData = {
      name,
      targetAmount: parseFloat(targetAmount),
      deadline: new Date(Date.now() + parseInt(deadline) * 24 * 60 * 60 * 1000),
      autoDeduct: {
        enabled: autoDeductEnabled,
        amount: autoDeductEnabled ? parseFloat(autoDeductAmount) : 0,
        frequency
      }
    };

    onSubmit(goalData);
    resetForm();
  };

  const resetForm = () => {
    setName('');
    setTargetAmount('');
    setDeadline('');
    setAutoDeductEnabled(false);
    setAutoDeductAmount('');
    setFrequency('weekly');
  };

  const FrequencyButton = ({ 
    value, 
    label, 
    selected, 
    onPress 
  }: { 
    value: string, 
    label: string, 
    selected: boolean, 
    onPress: () => void 
  }) => (
    <TouchableOpacity
      style={[styles.frequencyButton, selected && styles.frequencyButtonSelected]}
      onPress={onPress}
    >
      <Text style={[styles.frequencyText, selected && styles.frequencyTextSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Create Savings Goal</Text>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <X size={24} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Goal Name</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="e.g., Emergency Fund"
                placeholderTextColor="#6B7280"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Target Amount ($)</Text>
              <TextInput
                style={styles.input}
                value={targetAmount}
                onChangeText={setTargetAmount}
                placeholder="5000"
                placeholderTextColor="#6B7280"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Deadline (days from now)</Text>
              <TextInput
                style={styles.input}
                value={deadline}
                onChangeText={setDeadline}
                placeholder="365"
                placeholderTextColor="#6B7280"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.toggleSection}>
              <View style={styles.toggleHeader}>
                <Text style={styles.label}>Auto-Deduct</Text>
                <Switch
                  value={autoDeductEnabled}
                  onValueChange={setAutoDeductEnabled}
                  trackColor={{ false: '#374151', true: '#3B82F6' }}
                  thumbColor="#FFFFFF"
                />
              </View>
              
              {autoDeductEnabled && (
                <View style={styles.autoDeductSettings}>
                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Amount ($)</Text>
                    <TextInput
                      style={styles.input}
                      value={autoDeductAmount}
                      onChangeText={setAutoDeductAmount}
                      placeholder="100"
                      placeholderTextColor="#6B7280"
                      keyboardType="numeric"
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Frequency</Text>
                    <View style={styles.frequencyContainer}>
                      <FrequencyButton
                        value="daily"
                        label="Daily"
                        selected={frequency === 'daily'}
                        onPress={() => setFrequency('daily')}
                      />
                      <FrequencyButton
                        value="weekly"
                        label="Weekly"
                        selected={frequency === 'weekly'}
                        onPress={() => setFrequency('weekly')}
                      />
                      <FrequencyButton
                        value="monthly"
                        label="Monthly"
                        selected={frequency === 'monthly'}
                        onPress={() => setFrequency('monthly')}
                      />
                    </View>
                  </View>
                </View>
              )}
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Create Goal</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F12',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    flex: 1,
  },
  form: {
    padding: 20,
    gap: 24,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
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
  toggleSection: {
    gap: 16,
  },
  toggleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  autoDeductSettings: {
    gap: 20,
    paddingLeft: 16,
    borderLeftWidth: 2,
    borderLeftColor: '#3B82F6',
  },
  frequencyContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  frequencyButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#1C1C1C',
    borderWidth: 1,
    borderColor: '#374151',
    alignItems: 'center',
  },
  frequencyButtonSelected: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  frequencyText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  frequencyTextSelected: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#374151',
  },
  submitButton: {
    backgroundColor: '#3B82F6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});