import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CreditCard as Edit3, Trash2, Target } from 'lucide-react-native';

interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: Date;
  autoDeduct: {
    enabled: boolean;
    amount: number;
    frequency: 'daily' | 'weekly' | 'monthly';
  };
}

interface SavingsGoalCardProps {
  goal: SavingsGoal;
  onEdit: () => void;
  onDelete: () => void;
}

export const SavingsGoalCard: React.FC<SavingsGoalCardProps> = ({
  goal,
  onEdit,
  onDelete
}) => {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const daysLeft = Math.ceil((goal.deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.goalInfo}>
          <View style={styles.iconContainer}>
            <Target size={16} color="#3B82F6" />
          </View>
          <Text style={styles.goalName}>{goal.name}</Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
            <Edit3 size={16} color="#9CA3AF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={onDelete}>
            <Trash2 size={16} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.progressSection}>
        <View style={styles.amountRow}>
          <Text style={styles.currentAmount}>
            ${goal.currentAmount.toFixed(2)}
          </Text>
          <Text style={styles.targetAmount}>
            of ${goal.targetAmount.toFixed(2)}
          </Text>
        </View>
        
        <View style={styles.progressBar}>
          <View 
            style={[styles.progressFill, { width: `${Math.min(progress, 100)}%` }]} 
          />
        </View>
        
        <View style={styles.progressInfo}>
          <Text style={styles.progressText}>
            {progress.toFixed(1)}% complete
          </Text>
          <Text style={styles.daysLeft}>
            {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}
          </Text>
        </View>
      </View>

      {goal.autoDeduct.enabled && (
        <View style={styles.autoDeductInfo}>
          <Text style={styles.autoDeductText}>
            Auto-saving ${goal.autoDeduct.amount} {goal.autoDeduct.frequency}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1C1C1C',
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3B82F620',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  goalName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 8,
  },
  progressSection: {
    gap: 12,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  currentAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#22D3EE',
  },
  targetAmount: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#374151',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#22D3EE',
    borderRadius: 4,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 12,
    color: '#22D3EE',
    fontWeight: '500',
  },
  daysLeft: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  autoDeductInfo: {
    backgroundColor: '#3B82F610',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3B82F620',
  },
  autoDeductText: {
    fontSize: 12,
    color: '#3B82F6',
    textAlign: 'center',
  },
});