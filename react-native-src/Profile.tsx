import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { ArrowLeft, Settings, Edit2, Plus, ChevronRight, Battery, Zap, History, ShieldCheck, CreditCard } from 'lucide-react-native';
import { Screen, ServiceHistoryItem } from './types';
import { SERVICE_HISTORY } from './constants';

interface ProfileProps {
  setScreen: (screen: Screen) => void;
}

const Profile: React.FC<ProfileProps> = ({ setScreen }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setScreen('home')} style={styles.backButton}>
            <ArrowLeft size={24} color="#0f172a" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Account</Text>
          <TouchableOpacity style={styles.settingsButton}>
            <Settings size={24} color="#0f172a" />
          </TouchableOpacity>
        </View>

        {/* Profile Info */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200' }} 
              style={styles.avatar}
            />
            <TouchableOpacity style={styles.editButton}>
              <Edit2 size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>Alexander Wright</Text>
          <Text style={styles.userEmail}>alex.wright@email.com</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Premium Member</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          <StatCard label="Services" value="12" />
          <StatCard label="Savings" value="$142" />
          <StatCard label="Points" value="850" />
        </View>

        {/* Menu Sections */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>My Vehicles</Text>
          <VehicleCard 
            name="Tesla Model 3" 
            license="KEV-8829" 
            img="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=200" 
          />
          <TouchableOpacity style={styles.addVehicle}>
            <Plus size={20} color="#1142d4" />
            <Text style={styles.addVehicleText}>Add New Vehicle</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menuSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Service History</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>
          {SERVICE_HISTORY.map(item => (
            <HistoryItem key={item.id} item={item} />
          ))}
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <MenuOption icon={<CreditCard size={20} color="#64748b" />} label="Payment Methods" />
          <MenuOption icon={<ShieldCheck size={20} color="#64748b" />} label="Security & Privacy" />
          <MenuOption icon={<History size={20} color="#64748b" />} label="Notification Settings" />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const StatCard = ({ label, value }: { label: string, value: string }) => (
  <View style={styles.statCard}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const VehicleCard = ({ name, license, img }: { name: string, license: string, img: string }) => (
  <TouchableOpacity style={styles.vehicleCard}>
    <Image source={{ uri: img }} style={styles.vehicleImg} />
    <View style={styles.vehicleInfo}>
      <Text style={styles.vehicleName}>{name}</Text>
      <Text style={styles.vehicleLicense}>{license}</Text>
    </View>
    <ChevronRight size={20} color="#94a3b8" />
  </TouchableOpacity>
);

const HistoryItem = ({ item }: { item: ServiceHistoryItem }) => (
  <TouchableOpacity style={styles.historyItem}>
    <View style={[styles.historyIcon, item.type === 'charge' ? styles.chargeIcon : styles.syncIcon]}>
      {item.type === 'charge' ? <Battery size={20} color="#16a34a" /> : <Zap size={20} color="#1142d4" />}
    </View>
    <View style={styles.historyInfo}>
      <Text style={styles.historyTitle}>{item.title}</Text>
      <Text style={styles.historyDate}>{item.date} • {item.vehicle}</Text>
    </View>
    <Text style={styles.historyPrice}>{item.price}</Text>
  </TouchableOpacity>
);

const MenuOption = ({ icon, label }: { icon: any, label: string }) => (
  <TouchableOpacity style={styles.menuOption}>
    <View style={styles.optionIcon}>{icon}</View>
    <Text style={styles.optionLabel}>{label}</Text>
    <ChevronRight size={20} color="#94a3b8" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  settingsButton: {
    padding: 8,
  },
  profileSection: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#fff',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1142d4',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  userEmail: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  badge: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100,
    marginTop: 12,
  },
  badgeText: {
    color: '#1142d4',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1142d4',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  menuSection: {
    padding: 24,
    backgroundColor: '#fff',
    marginTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 14,
    color: '#1142d4',
    fontWeight: '600',
  },
  vehicleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  vehicleImg: {
    width: 48,
    height: 48,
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
    marginTop: 2,
  },
  addVehicle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#1142d4',
    borderStyle: 'dashed',
    borderRadius: 16,
  },
  addVehicleText: {
    color: '#1142d4',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chargeIcon: {
    backgroundColor: '#f0fdf4',
  },
  syncIcon: {
    backgroundColor: '#eff6ff',
  },
  historyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  historyDate: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  historyPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  menuOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionLabel: {
    flex: 1,
    marginLeft: 16,
    fontSize: 15,
    color: '#0f172a',
    fontWeight: '500',
  },
});

export default Profile;
