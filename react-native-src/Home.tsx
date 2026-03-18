import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput, SafeAreaView } from 'react-native';
import { Search, Bell, Battery, Zap, ShieldCheck, ChevronRight, MapPin, Navigation, Clock } from 'lucide-react-native';
import { Screen } from './types';

interface HomeProps {
  setScreen: (screen: Screen) => void;
}

const Home: React.FC<HomeProps> = ({ setScreen }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, Alexander</Text>
            <Text style={styles.subGreeting}>Your battery is at 85% health</Text>
          </View>
          <TouchableOpacity style={styles.iconButton}>
            <Bell size={24} color="#1e293b" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#94a3b8" style={styles.searchIcon} />
          <TextInput 
            placeholder="Search battery models..." 
            style={styles.searchInput}
            placeholderTextColor="#94a3b8"
          />
        </View>

        {/* Quick Action Card */}
        <TouchableOpacity 
          style={styles.actionCard}
          onPress={() => setScreen('request')}
        >
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Request Service</Text>
            <Text style={styles.actionDesc}>Get expert help in 15 mins</Text>
            <View style={styles.actionBadge}>
              <Text style={styles.actionBadgeText}>Emergency Support</Text>
            </View>
          </View>
          <View style={styles.actionIconContainer}>
            <Zap size={32} color="#fff" />
          </View>
        </TouchableOpacity>

        {/* Services Grid */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Our Services</Text>
          <TouchableOpacity onPress={() => setScreen('catalog')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.servicesGrid}>
          <ServiceItem icon={<Battery size={24} color="#1142d4" />} label="Replacement" />
          <ServiceItem icon={<Zap size={24} color="#1142d4" />} label="Jumpstart" />
          <ServiceItem icon={<ShieldCheck size={24} color="#1142d4" />} label="Testing" />
          <ServiceItem icon={<Clock size={24} color="#1142d4" />} label="Maintenance" />
        </View>

        {/* Active Request (If any) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active Request</Text>
        </View>
        <TouchableOpacity 
          style={styles.trackingCard}
          onPress={() => setScreen('tracking')}
        >
          <View style={styles.trackingInfo}>
            <View style={styles.trackingHeader}>
              <Text style={styles.trackingStatus}>Technician is on the way</Text>
              <Text style={styles.trackingTime}>4 mins away</Text>
            </View>
            <View style={styles.trackingDetails}>
              <MapPin size={16} color="#64748b" />
              <Text style={styles.trackingLocation}>123 Market St, San Francisco</Text>
            </View>
          </View>
          <ChevronRight size={20} color="#94a3b8" />
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <NavButton icon={<Navigation size={24} />} label="Home" active onPress={() => setScreen('home')} />
        <NavButton icon={<Search size={24} />} label="Catalog" onPress={() => setScreen('catalog')} />
        <NavButton icon={<Bell size={24} />} label="Tickets" onPress={() => setScreen('tickets')} />
        <NavButton icon={<Clock size={24} />} label="Account" onPress={() => setScreen('profile')} />
      </View>
    </SafeAreaView>
  );
};

const ServiceItem = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <TouchableOpacity style={styles.serviceItem}>
    <View style={styles.serviceIcon}>{icon}</View>
    <Text style={styles.serviceLabel}>{label}</Text>
  </TouchableOpacity>
);

const NavButton = ({ icon, label, active, onPress }: { icon: any, label: string, active?: boolean, onPress: () => void }) => (
  <TouchableOpacity style={styles.navButton} onPress={onPress}>
    {React.cloneElement(icon, { color: active ? '#1142d4' : '#94a3b8' })}
    <Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  subGreeting: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 24,
    paddingHorizontal: 16,
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#0f172a',
  },
  actionCard: {
    backgroundColor: '#1142d4',
    margin: 24,
    padding: 24,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#1142d4',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  actionDesc: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  actionBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  actionBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  actionIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  seeAll: {
    fontSize: 14,
    color: '#1142d4',
    fontWeight: '600',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
  serviceItem: {
    width: '25%',
    alignItems: 'center',
    marginBottom: 24,
  },
  serviceIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 8,
  },
  serviceLabel: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '500',
  },
  trackingCard: {
    backgroundColor: '#fff',
    marginHorizontal: 24,
    padding: 20,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  trackingInfo: {
    flex: 1,
  },
  trackingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  trackingStatus: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  trackingTime: {
    fontSize: 12,
    color: '#1142d4',
    fontWeight: 'bold',
  },
  trackingDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trackingLocation: {
    fontSize: 12,
    color: '#64748b',
    marginLeft: 4,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#fff',
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingBottom: 20,
  },
  navButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navLabel: {
    fontSize: 10,
    color: '#94a3b8',
    marginTop: 4,
  },
  navLabelActive: {
    color: '#1142d4',
    fontWeight: 'bold',
  },
});

export default Home;
