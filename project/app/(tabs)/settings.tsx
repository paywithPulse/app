import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Shield, Key, Bell, Moon, Sun, Eye, EyeOff, DollarSign, ChevronRight, Smartphone, CircleHelp as HelpCircle, LogOut } from 'lucide-react-native';
import { useSettings } from '@/hooks/useSettings';

export default function SettingsTab() {
  const { 
    settings, 
    updateSettings, 
    resetPin, 
    setupRecovery, 
    logout 
  } = useSettings();

  const [isLoading, setIsLoading] = useState(false);

  const handleResetPin = async () => {
    Alert.alert(
      'Reset PIN',
      'Are you sure you want to reset your wallet PIN?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          onPress: async () => {
            setIsLoading(true);
            try {
              await resetPin();
              Alert.alert('Success', 'PIN has been reset');
            } catch (error) {
              Alert.alert('Error', 'Failed to reset PIN');
            } finally {
              setIsLoading(false);
            }
          }
        }
      ]
    );
  };

  const handleSetupRecovery = () => {
    Alert.alert('Smart Recovery', 'Recovery setup would open here');
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout? Make sure you have your seed phrase backed up.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: logout
        }
      ]
    );
  };

  const SettingsSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionContent}>
        {children}
      </View>
    </View>
  );

  const SettingsItem = ({ 
    icon: Icon, 
    title, 
    description, 
    onPress, 
    showChevron = true,
    rightComponent 
  }: {
    icon: any,
    title: string,
    description?: string,
    onPress?: () => void,
    showChevron?: boolean,
    rightComponent?: React.ReactNode
  }) => (
    <TouchableOpacity 
      style={styles.settingsItem}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.settingsItemLeft}>
        <View style={styles.settingsIcon}>
          <Icon size={20} color="#3B82F6" />
        </View>
        <View>
          <Text style={styles.settingsItemTitle}>{title}</Text>
          {description && (
            <Text style={styles.settingsItemDescription}>{description}</Text>
          )}
        </View>
      </View>
      <View style={styles.settingsItemRight}>
        {rightComponent}
        {showChevron && onPress && (
          <ChevronRight size={16} color="#9CA3AF" />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Customize your Pulse experience</Text>
        </View>

        <SettingsSection title="Security">
          <SettingsItem
            icon={Key}
            title="Update PIN"
            description="Change your 4-digit transaction PIN"
            onPress={handleResetPin}
          />
          <SettingsItem
            icon={Shield}
            title="Smart Recovery"
            description="Set up social recovery for your wallet"
            onPress={handleSetupRecovery}
          />
        </SettingsSection>

        <SettingsSection title="Preferences">
          <SettingsItem
            icon={settings.offRampToken === 'USDC' ? DollarSign : DollarSign}
            title="Off-ramp Token"
            description={`Current: ${settings.offRampToken}`}
            onPress={() => Alert.alert('Token Selection', 'Token selection would open here')}
          />
          <SettingsItem
            icon={settings.darkMode ? Moon : Sun}
            title="Theme"
            description={settings.darkMode ? 'Dark mode' : 'Light mode'}
            showChevron={false}
            rightComponent={
              <Switch
                value={settings.darkMode}
                onValueChange={(value) => updateSettings({ darkMode: value })}
                trackColor={{ false: '#374151', true: '#3B82F6' }}
                thumbColor="#FFFFFF"
              />
            }
          />
          <SettingsItem
            icon={settings.hideBalance ? EyeOff : Eye}
            title="Hide Balance"
            description="Hide balance on home screen"
            showChevron={false}
            rightComponent={
              <Switch
                value={settings.hideBalance}
                onValueChange={(value) => updateSettings({ hideBalance: value })}
                trackColor={{ false: '#374151', true: '#3B82F6' }}
                thumbColor="#FFFFFF"
              />
            }
          />
          <SettingsItem
            icon={DollarSign}
            title="Currency"
            description={`Display in ${settings.currency}`}
            onPress={() => Alert.alert('Currency', 'Currency selection would open here')}
          />
        </SettingsSection>

        <SettingsSection title="Notifications">
          <SettingsItem
            icon={Bell}
            title="Security Notifications"
            description="Get alerted for important security events"
            showChevron={false}
            rightComponent={
              <Switch
                value={settings.securityNotifications}
                onValueChange={(value) => updateSettings({ securityNotifications: value })}
                trackColor={{ false: '#374151', true: '#3B82F6' }}
                thumbColor="#FFFFFF"
              />
            }
          />
          <SettingsItem
            icon={Smartphone}
            title="Transaction Alerts"
            description="Push notifications for transactions"
            showChevron={false}
            rightComponent={
              <Switch
                value={settings.transactionAlerts}
                onValueChange={(value) => updateSettings({ transactionAlerts: value })}
                trackColor={{ false: '#374151', true: '#3B82F6' }}
                thumbColor="#FFFFFF"
              />
            }
          />
        </SettingsSection>

        <SettingsSection title="Support">
          <SettingsItem
            icon={HelpCircle}
            title="Help & Support"
            description="Get help with using Pulse"
            onPress={() => Alert.alert('Support', 'Support would open here')}
          />
        </SettingsSection>

        <SettingsSection title="Account">
          <SettingsItem
            icon={LogOut}
            title="Logout"
            description="Sign out of your wallet"
            onPress={handleLogout}
          />
        </SettingsSection>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Pulse v1.0.0</Text>
          <Text style={styles.footerSubtext}>
            Bankless, Borderless, and Always On
          </Text>
        </View>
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
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9CA3AF',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: '#1C1C1C',
    borderRadius: 12,
    overflow: 'hidden',
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  settingsItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingsIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#374151',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingsItemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#F9FAFB',
    marginBottom: 2,
  },
  settingsItemDescription: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  settingsItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  footerText: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#22D3EE',
    fontStyle: 'italic',
  },
});