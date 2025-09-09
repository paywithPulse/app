import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Target, Calendar, TrendingUp, CreditCard as Edit3, Trash2 } from 'lucide-react-native';
import { useSavings } from '@/hooks/useSavings';
import { SavingsGoalCard } from '@/components/SavingsGoalCard';
import { CreateGoalModal } from '@/components/CreateGoalModal';

export default function SavingsTab() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const { goals, createGoal, updateGoal, deleteGoal } = useSavings();

  const handleCreateGoal = async (goalData: any) => {
    try {
      await createGoal(goalData);
      setShowCreateModal(false);
      Alert.alert('Success', 'Savings goal created successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to create savings goal');
    }
  };

  const handleEditGoal = (goalId: string) => {
    Alert.alert('Edit Goal', 'Edit functionality would open here');
  };

  const handleDeleteGoal = (goalId: string) => {
    Alert.alert(
      'Delete Goal',
      'Are you sure you want to delete this savings goal?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteGoal(goalId)
        }
      ]
    );
  };

  const totalSaved = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Savings</Text>
            <Text style={styles.subtitle}>Build your financial future</Text>
          </View>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => setShowCreateModal(true)}
          >
            <Plus size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Overview */}
        <View style={styles.overviewContainer}>
          <View style={styles.overviewCard}>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>Total Saved</Text>
              <Text style={styles.overviewValue}>${totalSaved.toFixed(2)}</Text>
            </View>
            <View style={styles.overviewDivider} />
            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>Total Target</Text>
              <Text style={styles.overviewValue}>${totalTarget.toFixed(2)}</Text>
            </View>
            <View style={styles.overviewDivider} />
            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>Progress</Text>
              <Text style={styles.overviewValue}>
                {totalTarget > 0 ? `${((totalSaved / totalTarget) * 100).toFixed(1)}%` : '0%'}
              </Text>
            </View>
          </View>
        </View>

        {/* Savings Goals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Goals</Text>
          {goals.length > 0 ? (
            <View style={styles.goalsList}>
              {goals.map((goal) => (
                <SavingsGoalCard 
                  key={goal.id}
                  goal={goal}
                  onEdit={() => handleEditGoal(goal.id)}
                  onDelete={() => handleDeleteGoal(goal.id)}
                />
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Target size={48} color="#9CA3AF" />
              <Text style={styles.emptyTitle}>No savings goals yet</Text>
              <Text style={styles.emptyDescription}>
                Create your first savings goal to start building your financial future
              </Text>
              <TouchableOpacity 
                style={styles.createFirstGoalButton}
                onPress={() => setShowCreateModal(true)}
              >
                <Text style={styles.createFirstGoalText}>Create Your First Goal</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Tips Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Savings Tips</Text>
          <View style={styles.tipsList}>
            <View style={styles.tipItem}>
              <TrendingUp size={20} color="#22D3EE" />
              <Text style={styles.tipText}>
                Set up automatic deductions to reach your goals faster
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Calendar size={20} color="#22D3EE" />
              <Text style={styles.tipText}>
                Regular small amounts work better than large irregular deposits
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Target size={20} color="#22D3EE" />
              <Text style={styles.tipText}>
                Break large goals into smaller, achievable milestones
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Create Goal Modal */}
      <CreateGoalModal 
        visible={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateGoal}
      />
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
    justifyContent: 'space-between',
    alignItems: 'center',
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
  addButton: {
    backgroundColor: '#3B82F6',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overviewContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  overviewCard: {
    backgroundColor: '#1C1C1C',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  overviewItem: {
    flex: 1,
    alignItems: 'center',
  },
  overviewLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
    textAlign: 'center',
  },
  overviewValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F9FAFB',
    textAlign: 'center',
  },
  overviewDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#374151',
    marginHorizontal: 16,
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
  goalsList: {
    gap: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F9FAFB',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 32,
  },
  createFirstGoalButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  createFirstGoalText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  tipsList: {
    gap: 16,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#1C1C1C',
    padding: 16,
    borderRadius: 12,
  },
  tipText: {
    flex: 1,
    color: '#F9FAFB',
    fontSize: 14,
  },
});