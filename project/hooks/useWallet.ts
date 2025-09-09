import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Token {
  symbol: string;
  name: string;
  balance: number;
  usdValue: number;
  chain: string;
  address: string;
}

interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'off-ramp';
  amount: number;
  token: string;
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
  hash?: string;
}

interface OffRampParams {
  token: Token;
  chain: string;
  amount: number;
  ngnAccount: string;
  method: 'manual' | 'card';
}

export const useWallet = () => {
  const [wallet, setWallet] = useState<ethers.Wallet | null>(null);
  const [balance, setBalance] = useState(0);
  const [tokens, setTokens] = useState<Token[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [cardStatus, setCardStatus] = useState<'active' | 'frozen' | 'not-requested'>('not-requested');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadMockData();
  }, []);

  const loadMockData = () => {
    // Create a mock wallet for demo purposes
    const mockWallet = ethers.Wallet.createRandom();
    setWallet(mockWallet);
    
    // Mock tokens
    setTokens([
      {
        symbol: 'USDC',
        name: 'USD Coin',
        balance: 1250.50,
        usdValue: 1250.50,
        chain: 'Ethereum',
        address: '0xa0b86a33e6842c8f606e3e8a8c5d3c5e4b2b4a0e'
      },
      {
        symbol: 'USDT',
        name: 'Tether USD',
        balance: 500.00,
        usdValue: 500.00,
        chain: 'Polygon',
        address: '0xb0b86a33e6842c8f606e3e8a8c5d3c5e4b2b4a0f'
      },
      {
        symbol: 'ETH',
        name: 'Ethereum',
        balance: 0.75,
        usdValue: 1875.00,
        chain: 'Ethereum',
        address: '0x0000000000000000000000000000000000000000'
      }
    ]);

    // Mock transactions
    setTransactions([
      {
        id: '1',
        type: 'receive',
        amount: 100,
        token: 'USDC',
        timestamp: new Date(Date.now() - 3600000),
        status: 'completed',
        hash: '0x1234567890abcdef'
      },
      {
        id: '2',
        type: 'off-ramp',
        amount: 250,
        token: 'USDT',
        timestamp: new Date(Date.now() - 7200000),
        status: 'completed'
      }
    ]);

    // Calculate total balance
    const total = [1250.50, 500.00, 1875.00].reduce((sum, val) => sum + val, 0);
    setBalance(total);

    // Mock card status
    setCardStatus('active');
  };

  const createWallet = async (): Promise<{ wallet: ethers.Wallet; mnemonic: string }> => {
    setIsLoading(true);
    try {
      const newWallet = ethers.Wallet.createRandom();
      
      await AsyncStorage.setItem('wallet', JSON.stringify({
        address: newWallet.address,
        privateKey: newWallet.privateKey
      }));

      setWallet(newWallet);
      return { wallet: newWallet, mnemonic: newWallet.mnemonic?.phrase || '' };
    } catch (error) {
      throw new Error('Failed to create wallet');
    } finally {
      setIsLoading(false);
    }
  };

  const importWallet = async (mnemonic: string): Promise<ethers.Wallet> => {
    setIsLoading(true);
    try {
      const importedWallet = ethers.Wallet.fromMnemonic(mnemonic);
      
      await AsyncStorage.setItem('wallet', JSON.stringify({
        address: importedWallet.address,
        privateKey: importedWallet.privateKey
      }));

      setWallet(importedWallet);
      return importedWallet;
    } catch (error) {
      throw new Error('Invalid mnemonic phrase');
    } finally {
      setIsLoading(false);
    }
  };

  const executeOffRamp = async (params: OffRampParams) => {
    setIsLoading(true);
    try {
      // Simulate off-ramp process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newTransaction: Transaction = {
        id: Date.now().toString(),
        type: 'off-ramp',
        amount: params.amount,
        token: params.token.symbol,
        timestamp: new Date(),
        status: 'completed'
      };

      setTransactions(prev => [newTransaction, ...prev]);
      
      // Update token balance
      setTokens(prev => prev.map(token => 
        token.symbol === params.token.symbol 
          ? { ...token, balance: token.balance - params.amount }
          : token
      ));

      return newTransaction;
    } finally {
      setIsLoading(false);
    }
  };

  const refreshWallet = async () => {
    setIsLoading(true);
    try {
      // Simulate refresh delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      loadMockData();
    } finally {
      setIsLoading(false);
    }
  };

  return {
    wallet,
    balance,
    tokens,
    transactions,
    cardStatus,
    isLoading,
    createWallet,
    importWallet,
    executeOffRamp,
    refreshWallet
  };
};