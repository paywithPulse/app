import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList } from 'react-native';
import { ChevronDown } from 'lucide-react-native';

interface Chain {
  id: string;
  name: string;
  symbol: string;
}

interface ChainSelectorProps {
  selectedChain: Chain | null;
  onSelect: (chain: Chain) => void;
}

const SUPPORTED_CHAINS: Chain[] = [
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
  { id: 'polygon', name: 'Polygon', symbol: 'MATIC' },
  { id: 'bsc', name: 'BSC', symbol: 'BNB' },
  { id: 'arbitrum', name: 'Arbitrum', symbol: 'ETH' },
];

export const ChainSelector: React.FC<ChainSelectorProps> = ({
  selectedChain,
  onSelect
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  const handleSelect = (chain: Chain) => {
    onSelect(chain);
    setModalVisible(false);
  };

  const renderChainItem = ({ item }: { item: Chain }) => (
    <TouchableOpacity
      style={styles.chainItem}
      onPress={() => handleSelect(item)}
    >
      <Text style={styles.chainName}>{item.name}</Text>
      <Text style={styles.chainSymbol}>{item.symbol}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Chain</Text>
      <TouchableOpacity
        style={styles.selector}
        onPress={() => setModalVisible(true)}
      >
        <View style={styles.selectorContent}>
          {selectedChain ? (
            <Text style={styles.selectedText}>{selectedChain.name}</Text>
          ) : (
            <Text style={styles.placeholderText}>Choose a chain</Text>
          )}
        </View>
        <ChevronDown size={20} color="#9CA3AF" />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Chain</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.modalClose}>Close</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={SUPPORTED_CHAINS}
            renderItem={renderChainItem}
            keyExtractor={(item) => item.id}
            style={styles.chainList}
          />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#F9FAFB',
  },
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1C1C1C',
    borderWidth: 1,
    borderColor: '#374151',
    borderRadius: 12,
    padding: 16,
  },
  selectorContent: {
    flex: 1,
  },
  selectedText: {
    color: '#F9FAFB',
    fontSize: 16,
  },
  placeholderText: {
    color: '#6B7280',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#0B0F12',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  modalClose: {
    fontSize: 16,
    color: '#3B82F6',
  },
  chainList: {
    flex: 1,
  },
  chainItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  chainName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#F9FAFB',
  },
  chainSymbol: {
    fontSize: 14,
    color: '#9CA3AF',
  },
});