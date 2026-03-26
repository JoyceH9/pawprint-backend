import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CircularProgress } from '../../src/components/ui/CircularProgress';
import { PillBadge } from '../../src/components/ui/PillBadge';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Mock data
const mockPet = {
  id: 1,
  name: 'Coco',
  breed: 'Golden Retriever',
  age: 3,
  weight: 28.5,
  bio: 'Coco is a playful and affectionate golden retriever who loves fetch, swimming, and cuddles. She has been with us since she was 8 weeks old and brings joy to everyone she meets.',
  photo_url: 'https://picsum.photos/seed/coco/400/500',
  health_status: 'Excellent',
  owner_id: 1,
};

const mockActivities = [
  {
    id: 1,
    type: 'walk',
    description: 'Morning Walk',
    subtitle: 'Riverside Park — 45 min',
    time: '2h ago',
    iconColor: '#ccfacc',
    iconBg: '#3d6441',
    icon: 'footsteps-outline' as const,
  },
  {
    id: 2,
    type: 'meal',
    description: 'Feeding Time',
    subtitle: 'Premium kibble — 250g',
    time: '5h ago',
    iconColor: '#bceaf6',
    iconBg: '#35626c',
    icon: 'restaurant-outline' as const,
  },
  {
    id: 3,
    type: 'play',
    description: 'Play Session',
    subtitle: 'Fetch with tennis ball',
    time: '8h ago',
    iconColor: '#fff0e3',
    iconBg: '#805100',
    icon: 'tennisball-outline' as const,
  },
];

export default function ProfileScreen() {
  const imageHeight = SCREEN_WIDTH * (5 / 4);

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right']}>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Image Section */}
        <View style={{ height: imageHeight, position: 'relative' }}>
          <Image
            source={{ uri: mockPet.photo_url }}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
          />
          {/* Gradient overlay */}
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.65)']}
            style={styles.heroGradient}
          >
            {/* Pet info */}
            <View style={styles.heroPetInfo}>
              <Text style={styles.heroName}>{mockPet.name}</Text>
              <View style={styles.heroBadges}>
                <PillBadge label={`${mockPet.age} yrs`} />
                <PillBadge label={`${mockPet.weight} kg`} style={{ marginLeft: 8 }} />
              </View>
            </View>
          </LinearGradient>

          {/* Edit floating button */}
          <LinearGradient
            colors={['#fec96a', '#feb246', '#f09d20']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.editButton}
          >
            <TouchableOpacity style={styles.editButtonInner}>
              <Ionicons name="pencil" size={16} color="#805100" />
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* Content Section */}
        <View style={styles.content}>

          {/* Stats Bento - 2 columns */}
          <View style={styles.bentoRow}>
            {/* Breed Card */}
            <View style={[styles.bentoCard, styles.bentoLeft]}>
              <View style={styles.bentoIconCircle}>
                <Text style={{ fontSize: 28 }}>🐕</Text>
              </View>
              <Text style={styles.bentoLabel}>Breed</Text>
              <Text style={styles.bentoValue}>{mockPet.breed}</Text>
            </View>

            {/* Health Status Card */}
            <View style={[styles.bentoCard, styles.bentoRight]}>
              <View style={[styles.bentoIconCircle, { backgroundColor: '#3d6441' }]}>
                <Ionicons name="heart" size={24} color="#ccfacc" />
              </View>
              <Text style={[styles.bentoLabel, { color: '#2a5862' }]}>Health Status</Text>
              <Text style={[styles.bentoValue, { color: '#2a5862' }]}>{mockPet.health_status}</Text>
              <View style={styles.healthDot} />
            </View>
          </View>

          {/* About Card */}
          <View style={styles.aboutCard}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.bioText}>{mockPet.bio}</Text>
          </View>

          {/* Recent Activities */}
          <View style={styles.activitiesSection}>
            <Text style={styles.sectionTitle}>Recent Activities</Text>
            {mockActivities.map((activity) => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={[styles.activityIconContainer, { backgroundColor: activity.iconColor }]}>
                  <Ionicons name={activity.icon} size={20} color={activity.iconBg} />
                </View>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>{activity.description}</Text>
                  <Text style={styles.activitySubtitle}>{activity.subtitle}</Text>
                </View>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
            ))}
          </View>

          {/* Daily Vitality */}
          <View style={styles.vitalityCard}>
            <View style={styles.vitalityLeft}>
              <Text style={styles.vitalityTitle}>Daily Vitality</Text>
              <Text style={styles.vitalitySubtitle}>Overall wellness score</Text>
              <View style={styles.vitalityScoreRow}>
                <Text style={styles.vitalityScore}>82</Text>
                <Text style={styles.vitalityScoreUnit}>/ 100</Text>
              </View>
              <Text style={styles.vitalityNote}>Great condition today!</Text>
            </View>
            <View style={styles.vitalityRight}>
              <View style={styles.progressWrapper}>
                <CircularProgress
                  size={100}
                  progress={0.82}
                  color="#3d6441"
                  trackColor="#beebbf"
                  strokeWidth={10}
                />
                <View style={styles.progressCenter}>
                  <Text style={styles.progressText}>82%</Text>
                </View>
              </View>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fbf5f0',
  },
  scroll: {
    flex: 1,
    backgroundColor: '#fbf5f0',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  heroGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  heroPetInfo: {
    gap: 10,
  },
  heroName: {
    fontSize: 40,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#ffffff',
    letterSpacing: -1,
  },
  heroBadges: {
    flexDirection: 'row',
  },
  editButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    borderRadius: 9999,
    overflow: 'hidden',
  },
  editButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 6,
  },
  editButtonText: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#805100',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  bentoRow: {
    flexDirection: 'row',
    gap: 12,
  },
  bentoCard: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 16,
    padding: 16,
    justifyContent: 'space-between',
  },
  bentoLeft: {
    backgroundColor: '#f6f0ea',
  },
  bentoRight: {
    backgroundColor: '#bceaf6',
  },
  bentoIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ede7e2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bentoLabel: {
    fontSize: 11,
    fontFamily: 'BeVietnamPro_500Medium',
    color: '#5e5b57',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginTop: 4,
  },
  bentoValue: {
    fontSize: 16,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#302e2b',
    flexShrink: 1,
  },
  healthDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3d6441',
    position: 'absolute',
    top: 16,
    right: 16,
  },
  aboutCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#302e2b',
    marginBottom: 10,
  },
  bioText: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    lineHeight: 22,
  },
  activitiesSection: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  activityIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityInfo: {
    flex: 1,
    marginLeft: 12,
  },
  activityTitle: {
    fontSize: 15,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#302e2b',
  },
  activitySubtitle: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    marginTop: 2,
  },
  activityTime: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#b1aca8',
  },
  vitalityCard: {
    backgroundColor: '#ccfacc',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  vitalityLeft: {
    flex: 1,
  },
  vitalityTitle: {
    fontSize: 18,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#39613f',
  },
  vitalitySubtitle: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#39613f',
    opacity: 0.7,
    marginTop: 2,
  },
  vitalityScoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 12,
  },
  vitalityScore: {
    fontSize: 40,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#39613f',
  },
  vitalityScoreUnit: {
    fontSize: 16,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#39613f',
    marginLeft: 4,
    opacity: 0.6,
  },
  vitalityNote: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_500Medium',
    color: '#3d6441',
    marginTop: 4,
  },
  vitalityRight: {
    marginLeft: 16,
  },
  progressWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressText: {
    fontSize: 18,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#39613f',
  },
});
