import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { ArrowLeft, Phone, MessageSquare, MapPin, Clock, Star, ChevronRight } from 'lucide-react-native';
import { Screen } from './types';

interface TrackingProps {
  setScreen: (screen: Screen) => void;
}

const Tracking: React.FC<TrackingProps> = ({ setScreen }) => {
  return (
    <View style={styles.container}>
      {/* Map Background Placeholder */}
      <View style={styles.mapContainer}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000' }} 
          style={styles.mapImg}
        />
        <SafeAreaView style={styles.headerOverlay}>
          <TouchableOpacity onPress={() => setScreen('home')} style={styles.backButton}>
            <ArrowLeft size={24} color="#0f172a" />
          </TouchableOpacity>
        </View>
        
        {/* Map Markers Placeholder */}
        <View style={[styles.marker, styles.userMarker]}>
          <View style={styles.markerPulse} />
          <View style={styles.markerDot} />
        </View>
        
        <View style={[styles.marker, styles.techMarker]}>
          <View style={styles.techIcon}>
            <MapPin size={24} color="#fff" />
          </View>
        </View>
      </View>

      {/* Bottom Sheet Info */}
      <View style={styles.bottomSheet}>
        <View style={styles.dragHandle} />
        
        <View style={styles.statusHeader}>
          <View>
            <Text style={styles.statusTitle}>Technician is arriving</Text>
            <Text style={styles.statusSubtitle}>Estimated arrival: 4 mins</Text>
          </View>
          <View style={styles.timeBadge}>
            <Clock size={16} color="#fff" />
            <Text style={styles.timeText}>10:45 AM</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.techProfile}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' }} 
            style={styles.techAvatar}
          />
          <View style={styles.techInfo}>
            <Text style={styles.techName}>Marcus Johnson</Text>
            <View style={styles.ratingRow}>
              <Star size={14} color="#f59e0b" fill="#f59e0b" />
              <Text style={styles.ratingText}>4.9 (240 reviews)</Text>
            </View>
            <Text style={styles.vehicleInfo}>White Ford Transit • KEV-102</Text>
          </View>
          <View style={styles.contactActions}>
            <TouchableOpacity style={styles.contactButton}>
              <Phone size={20} color="#1142d4" />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.contactButton, styles.chatButton]} onPress={() => setScreen('chat')}>
              <MessageSquare size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.detailsButton}>
          <Text style={styles.detailsButtonText}>View Request Details</Text>
          <ChevronRight size={20} color="#64748b" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapImg: {
    width: '100%',
    height: '100%',
    opacity: 0.8,
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  marker: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userMarker: {
    top: '40%',
    left: '50%',
  },
  markerPulse: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(17, 66, 212, 0.2)',
    position: 'absolute',
  },
  markerDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#1142d4',
    borderWidth: 3,
    borderColor: '#fff',
  },
  techMarker: {
    top: '60%',
    left: '30%',
  },
  techIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1142d4',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  bottomSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: 40,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#e2e8f0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  statusSubtitle: {
    fontSize: 14,
    color: '#1142d4',
    fontWeight: '600',
    marginTop: 4,
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1142d4',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  timeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 24,
  },
  techProfile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  techAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  techInfo: {
    flex: 1,
    marginLeft: 16,
  },
  techName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#64748b',
    marginLeft: 4,
  },
  vehicleInfo: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
  },
  contactActions: {
    flexDirection: 'row',
    gap: 12,
  },
  contactButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatButton: {
    backgroundColor: '#1142d4',
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 16,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  detailsButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
});

export default Tracking;
