import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Package, Truck, MapPin, CircleCheck as CheckCircle } from 'lucide-react-native';

interface DeliveryData {
  trackingNumber: string;
  status: string;
  estimatedDelivery: Date;
  currentLocation: string;
}

interface DeliveryTrackerProps {
  deliveryData: DeliveryData;
}

export const DeliveryTracker: React.FC<DeliveryTrackerProps> = ({ deliveryData }) => {
  const getDeliverySteps = () => [
    { 
      id: 'ordered', 
      label: 'Card Ordered', 
      icon: Package, 
      completed: true 
    },
    { 
      id: 'shipped', 
      label: 'Shipped', 
      icon: Truck, 
      completed: true 
    },
    { 
      id: 'in-transit', 
      label: 'In Transit', 
      icon: MapPin, 
      completed: true 
    },
    { 
      id: 'delivered', 
      label: 'Delivered', 
      icon: CheckCircle, 
      completed: deliveryData.status === 'Delivered' 
    }
  ];

  const steps = getDeliverySteps();

  return (
    <View style={styles.container}>
      <View style={styles.trackingHeader}>
        <Text style={styles.trackingNumber}>
          Tracking: {deliveryData.trackingNumber}
        </Text>
        <Text style={styles.currentStatus}>{deliveryData.status}</Text>
      </View>

      <View style={styles.stepsContainer}>
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === steps.length - 1;
          
          return (
            <View key={step.id} style={styles.stepContainer}>
              <View style={styles.stepIndicator}>
                <View style={[
                  styles.stepIcon, 
                  step.completed && styles.stepIconCompleted
                ]}>
                  <Icon size={16} color={step.completed ? '#FFFFFF' : '#9CA3AF'} />
                </View>
                {!isLast && (
                  <View style={[
                    styles.stepLine, 
                    step.completed && styles.stepLineCompleted
                  ]} />
                )}
              </View>
              <Text style={[
                styles.stepLabel, 
                step.completed && styles.stepLabelCompleted
              ]}>
                {step.label}
              </Text>
            </View>
          );
        })}
      </View>

      <View style={styles.locationContainer}>
        <Text style={styles.locationText}>
          Current Location: {deliveryData.currentLocation}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1C1C1C',
    borderRadius: 12,
    padding: 16,
    gap: 16,
  },
  trackingHeader: {
    gap: 4,
  },
  trackingNumber: {
    fontSize: 14,
    fontWeight: '500',
    color: '#F9FAFB',
  },
  currentStatus: {
    fontSize: 12,
    color: '#22D3EE',
  },
  stepsContainer: {
    gap: 12,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepIndicator: {
    alignItems: 'center',
    width: 32,
  },
  stepIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#374151',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepIconCompleted: {
    backgroundColor: '#10B981',
  },
  stepLine: {
    width: 2,
    height: 20,
    backgroundColor: '#374151',
    marginTop: 4,
  },
  stepLineCompleted: {
    backgroundColor: '#10B981',
  },
  stepLabel: {
    fontSize: 14,
    color: '#9CA3AF',
    flex: 1,
  },
  stepLabelCompleted: {
    color: '#F9FAFB',
    fontWeight: '500',
  },
  locationContainer: {
    backgroundColor: '#0B0F12',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#374151',
  },
  locationText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});