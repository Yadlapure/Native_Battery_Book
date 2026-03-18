import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { ArrowLeft, Car, Zap, Battery, ShieldCheck, MapPin, ChevronRight, CheckCircle2 } from 'lucide-react-native';
import { Screen } from './types';

interface RequestServiceProps {
  setScreen: (screen: Screen) => void;
}

const RequestService: React.FC<RequestServiceProps> = ({ setScreen }) => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    { id: 'jumpstart', title: 'Emergency Jumpstart', desc: 'Dead battery? We\'ll get you moving.', icon: <Zap size={24} color="#f59e0b" />, price: '$49' },
    { id: 'replace', title: 'Battery Replacement', desc: 'New battery installed at your location.', icon: <Battery size={24} color="#1142d4" />, price: '$189+' },
    { id: 'test', title: 'Battery Health Test', desc: 'Full diagnostic of your electrical system.', icon: <ShieldCheck size={24} color="#10b981" />, price: '$29' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : setScreen('home')} style={styles.backButton}>
          <ArrowLeft size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Request Service</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressLine, { width: `${(step / 3) * 100}%` }]} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {step === 1 && (
          <View>
            <Text style={styles.stepTitle}>What do you need help with?</Text>
            <Text style={styles.stepDesc}>Select a service to continue</Text>
            
            {services.map(service => (
              <TouchableOpacity 
                key={service.id}
                style={[styles.serviceCard, selectedService === service.id && styles.selectedCard]}
                onPress={() => setSelectedService(service.id)}
              >
                <View style={styles.serviceIcon}>{service.icon}</View>
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                  <Text style={styles.serviceDesc}>{service.desc}</Text>
                </View>
                <Text style={styles.servicePrice}>{service.price}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {step === 2 && (
          <View>
            <Text style={styles.stepTitle}>Select your vehicle</Text>
            <Text style={styles.stepDesc}>Which car needs assistance?</Text>
            
            <TouchableOpacity style={[styles.vehicleCard, styles.selectedCard]}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=200' }} 
                style={styles.vehicleImg}
              />
              <View style={styles.vehicleInfo}>
                <Text style={styles.vehicleName}>Tesla Model 3</Text>
                <Text style={styles.vehicleLicense}>KEV-8829 • Blue</Text>
              </View>
              <CheckCircle2 size={24} color="#1142d4" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.vehicleCard}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=200' }} 
                style={styles.vehicleImg}
              />
              <View style={styles.vehicleInfo}>
                <Text style={styles.vehicleName}>Ford Mustang Mach-E</Text>
                <Text style={styles.vehicleLicense}>TXL-4410 • White</Text>
              </View>
              <ChevronRight size={20} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        )}

        {step === 3 && (
          <View>
            <Text style={styles.stepTitle}>Confirm Location</Text>
            <Text style={styles.stepDesc}>Where should we meet you?</Text>
            
            <View style={styles.mapPlaceholder}>
              <MapPin size={48} color="#1142d4" />
              <Text style={styles.mapText}>Map Preview</Text>
            </View>

            <View style={styles.locationCard}>
              <MapPin size={20} color="#1142d4" />
              <View style={styles.locationInfo}>
                <Text style={styles.locationTitle}>Current Location</Text>
                <Text style={styles.locationAddress}>123 Market St, San Francisco, CA</Text>
              </View>
              <TouchableOpacity>
                <Text style={styles.changeText}>Change</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.nextButton, (!selectedService && step === 1) && styles.disabledButton]}
          onPress={() => step < 3 ? setStep(step + 1) : setScreen('tracking')}
          disabled={!selectedService && step === 1}
        >
          <Text style={styles.nextButtonText}>
            {step === 3 ? 'Confirm & Request' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  progressContainer: {
    height: 4,
    backgroundColor: '#f1f5f9',
    width: '100%',
  },
  progressLine: {
    height: '100%',
    backgroundColor: '#1142d4',
  },
  content: {
    padding: 24,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  stepDesc: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 32,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8fafc',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 16,
  },
  selectedCard: {
    borderColor: '#1142d4',
    backgroundColor: '#eff6ff',
  },
  serviceIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  serviceInfo: {
    flex: 1,
    marginLeft: 16,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  serviceDesc: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1142d4',
  },
  vehicleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 16,
  },
  vehicleImg: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },
  vehicleInfo: {
    flex: 1,
    marginLeft: 16,
  },
  vehicleName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  vehicleLicense: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  mapPlaceholder: {
    height: 250,
    backgroundColor: '#f1f5f9',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  mapText: {
    marginTop: 12,
    color: '#94a3b8',
    fontWeight: 'bold',
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8fafc',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  locationInfo: {
    flex: 1,
    marginLeft: 16,
  },
  locationTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  locationAddress: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  changeText: {
    color: '#1142d4',
    fontWeight: 'bold',
    fontSize: 14,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  nextButton: {
    backgroundColor: '#1142d4',
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#94a3b8',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default RequestService;
