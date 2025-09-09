import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  createdAt: Date;
}

export const useSavings = () => {
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = async () => {
    try {
      const storedGoals = await AsyncStorage.getItem('savings_goals');
      if (storedGoals) {
        const parsedGoals = JSON.parse(storedGoals).map((goal: any) => ({
          ...goal,
          deadline: new Date(goal.deadline),
          createdAt: new Date(goal.createdAt)
        }));
        setGoals(parsedGoals);
      } else {
        // Load mock data
        const mockGoals: SavingsGoal[] = [
          {
            id: '1',
            name: 'Emergency Fund',
            targetAmount: 5000,
            currentAmount: 1250,
            deadline: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
            autoDeduct: {
              enabled: true,
              amount: 100,
              frequency: 'weekly'
            },
            createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
          },
          {
            id: '2',
            name: 'Vacation Fund',
            targetAmount: 2000,
            currentAmount: 450,
            deadline: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
            autoDeduct: {
              enabled: true,
              amount: 50,
              frequency: 'weekly'
            },
            createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)
          }
        ];
        setGoals(mockGoals);
        await AsyncStorage.setItem('savings_goals', JSON.stringify(mockGoals));
      }
    } catch (error) {
      console.error('Failed to load savings goals:', error);
    }
  };

  const createGoal = async (goalData: Omit<SavingsGoal, 'id' | 'currentAmount' | 'createdAt'>) => {
    setIsLoading(true);
    try {
      const newGoal: SavingsGoal = {
        ...goalData,
        id: Date.now().toString(),
        currentAmount: 0,
        createdAt: new Date()
      };

      const updatedGoals = [...goals, newGoal];
      setGoals(updatedGoals);
      await AsyncStorage.setItem('savings_goals', JSON.stringify(updatedGoals));
    } finally {
      setIsLoading(false);
    }
  };

  const updateGoal = async (goalId: string, updates: Partial<SavingsGoal>) => {
    setIsLoading(true);
    try {
      const updatedGoals = goals.map(goal => 
        goal.id === goalId ? { ...goal, ...updates } : goal
      );
      setGoals(updatedGoals);
      await AsyncStorage.setItem('savings_goals', JSON.stringify(updatedGoals));
    } finally {
      setIsLoading(false);
    }
  };

  const deleteGoal = async (goalId: string) => {
    setIsLoading(true);
    try {
      const updatedGoals = goals.filter(goal => goal.id !== goalId);
      setGoals(updatedGoals);
      await AsyncStorage.setItem('savings_goals', JSON.stringify(updatedGoals));
    } finally {
      setIsLoading(false);
    }
  };

  const addToGoal = async (goalId: string, amount: number) => {
    setIsLoading(true);
    try {
      const updatedGoals = goals.map(goal => 
        goal.id === goalId 
          ? { ...goal, currentAmount: goal.currentAmount + amount }
          : goal
      );
      setGoals(updatedGoals);
      await AsyncStorage.setItem('savings_goals', JSON.stringify(updatedGoals));
    } finally {
      setIsLoading(false);
    }
  };

  return {
    goals,
    isLoading,
    createGoal,
    updateGoal,
    deleteGoal,
    addToGoal
  };
};