import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { CircularProgress } from '../../src/components/ui/CircularProgress';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const mockLog = {
  date: 'Thursday, March 26',
  hydration_percent: 75,
  activity_percent: 60,
  photo_url: 'https://picsum.photos/seed/dogpark/200/200',
  notes: "Coco had a great day at the park! She made some new friends and loved splashing in the puddles.",
};

const mockActivities = [
  { id: 1, time: '07:30', title: 'Morning Walk', subtitle: 'Riverside Park — 45 min', completed: true, type: 'walk' },
  { id: 2, time: '08:15', title: 'Breakfast', subtitle: 'Premium kibble — 250g', completed: true, type: 'meal' },
  { id: 3, time: '12:00', title: 'Midday Play', subtitle: 'Backyard fetch session', completed: true, type: 'play' },
  { id: 4, time: '17:30', title: 'Evening Walk', subtitle: 'Neighborhood stroll', completed: false, type: 'walk' },
  { id: 5, time: '18:30', title: 'Dinner', subtitle: 'Wet food + kibble — 200g', completed: false, type: 'meal' },
];

const activityColors: Record<string, { bg: string; icon: string }> = {
  walk: { bg: '#ccfacc', icon: '#3d6441' },
  meal: { bg: '#bceaf6', icon: '#35626c' },
  play: { bg: '#fff0e3', icon: '#805100' },
};

export default function LogsScreen() {
  const bentoSize = (SCREEN_WIDTH - 48) / 2;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.pageTitle}>Daily Logs</Text>
            <Text style={styles.dateText}>{mockLog.date}</Text>
          </View>
          <TouchableOpacity style={styles.calendarButton}>
            <Ionicons name="calendar-outline" size={22} color="#302e2b" />
          </TouchableOpacity>
        </View>

        {/* Bento Row - Hydration & Activity */}
        <View style={styles.bentoRow}>
          {/* Hydration */}
          <View style={[styles.bentoCard, { backgroundColor: '#bceaf6', width: bentoSize, height: bentoSize }]}>
            <Text style={styles.bentoCategory}>HYDRATION</Text>
            <Text style={styles.bentoValue}>{mockLog.hydration_percent}%</Text>
            <Text style={styles.bentoSub}>daily goal</Text>
            <View style={styles.bentoProgress}>
              <View style={styles.progressContainer}>
                <CircularProgress
                  size={64}
                  progress={mockLog.hydration_percent / 100}
                  color="#35626c"
                  trackColor="#aedce7"
                  strokeWidth={7}
                />
                <View style={styles.progressInner}>
                  <Ionicons name="water" size={18} color="#35626c" />
                </View>
              </View>
            </View>
          </View>

          {/* Activity */}
          <View style={[styles.bentoCard, { backgroundColor: '#ccfacc', width: bentoSize, height: bentoSize }]}>
            <Text style={[styles.bentoCategory, { color: '#39613f' }]}>ACTIVITY</Text>
            <Text style={[styles.bentoValue, { color: '#39613f' }]}>{mockLog.activity_percent}%</Text>
            <Text style={[styles.bentoSub, { color: '#39613f' }]}>daily goal</Text>
            <View style={styles.bentoProgress}>
              <View style={styles.progressContainer}>
                <CircularProgress
                  size={64}
                  progress={mockLog.activity_percent / 100}
                  color="#3d6441"
                  trackColor="#beebbf"
                  strokeWidth={7}
                />
                <View style={styles.progressInner}>
                  <Ionicons name="flame" size={18} color="#3d6441" />
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Activity Timeline */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Activity Timeline</Text>
          {mockActivities.map((activity, idx) => {
            const colors = activityColors[activity.type] || activityColors.walk;
            const isLast = idx === mockActivities.length - 1;
            return (
              <View key={activity.id} style={styles.timelineItem}>
                {/* Left: time + line */}
                <View style={styles.timelineLeft}>
                  <Text style={styles.timelineTime}>{activity.time}</Text>
                  {!isLast && <View style={styles.timelineLine} />}
                </View>

                {/* Right: activity card */}
                <View
                  style={[
                    styles.timelineCard,
                    !activity.completed && styles.timelineCardPlanned,
                  ]}
                >
                  <View style={[styles.activityDot, { backgroundColor: colors.bg }]}>
                    <Ionicons
                      name={activity.type === 'walk' ? 'footsteps-outline' : activity.type === 'meal' ? 'restaurant-outline' : 'tennisball-outline'}
                      size={16}
                      color={colors.icon}
                    />
                  </View>
                  <View style={styles.timelineInfo}>
                    <Text style={[styles.timelineTitle, !activity.completed && styles.timelineTitlePlanned]}>
                      {activity.title}
                    </Text>
                    <Text style={styles.timelineSubtitle}>{activity.subtitle}</Text>
                  </View>
                  {activity.completed && (
                    <Ionicons name="checkmark-circle" size={18} color="#3d6441" />
                  )}
                  {!activity.completed && (
                    <View style={styles.plannedChip}>
                      <Text style={styles.plannedText}>Planned</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>

        {/* Daily Snapshot */}
        <View style={styles.snapshotCard}>
          <View style={styles.snapshotLeft}>
            <Text style={styles.snapshotTitle}>Daily Snapshot</Text>
            <Text style={styles.snapshotDate}>Today's highlight</Text>
            <Text style={styles.snapshotNote} numberOfLines={3}>{mockLog.notes}</Text>
            <TouchableOpacity style={styles.addPhotoButton}>
              <Ionicons name="camera-outline" size={16} color="#805100" />
              <Text style={styles.addPhotoText}>Add Photo</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.snapshotRight}>
            <Image
              source={{ uri: mockLog.photo_url }}
              style={styles.snapshotImage}
              contentFit="cover"
            />
          </View>
        </View>

      </ScrollView>

      {/* FAB */}
      <LinearGradient
        colors={['#fec96a', '#feb246', '#f09d20']}
        style={styles.fab}
      >
        <TouchableOpacity style={styles.fabInner}>
          <Ionicons name="add" size={28} color="#805100" />
        </TouchableOpacity>
      </LinearGradient>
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
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  pageTitle: {
    fontSize: 28,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#302e2b',
    letterSpacing: -0.5,
  },
  dateText: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    marginTop: 2,
  },
  calendarButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ede7e2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bentoRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  bentoCard: {
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
  },
  bentoCategory: {
    fontSize: 10,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#2a5862',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  bentoValue: {
    fontSize: 32,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#2a5862',
    marginTop: 4,
  },
  bentoSub: {
    fontSize: 11,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#2a5862',
    opacity: 0.7,
  },
  bentoProgress: {
    position: 'absolute',
    bottom: 12,
    right: 12,
  },
  progressContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressInner: {
    position: 'absolute',
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#302e2b',
    marginBottom: 16,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  timelineLeft: {
    width: 52,
    alignItems: 'center',
    paddingTop: 4,
  },
  timelineTime: {
    fontSize: 11,
    fontFamily: 'BeVietnamPro_500Medium',
    color: '#5e5b57',
  },
  timelineLine: {
    width: 1,
    flex: 1,
    backgroundColor: '#e2dcd6',
    marginTop: 6,
    marginBottom: 6,
  },
  timelineCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f6f0ea',
    borderRadius: 12,
    padding: 12,
    marginLeft: 8,
    marginBottom: 10,
    gap: 10,
  },
  timelineCardPlanned: {
    opacity: 0.65,
    borderWidth: 1,
    borderColor: '#b1aca8',
    borderStyle: 'dashed',
    backgroundColor: 'transparent',
  },
  activityDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineInfo: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#302e2b',
  },
  timelineTitlePlanned: {
    color: '#5e5b57',
  },
  timelineSubtitle: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    marginTop: 2,
  },
  plannedChip: {
    backgroundColor: '#e2dcd6',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  plannedText: {
    fontSize: 10,
    fontFamily: 'BeVietnamPro_500Medium',
    color: '#5e5b57',
  },
  snapshotCard: {
    backgroundColor: '#f6f0ea',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    marginBottom: 16,
  },
  snapshotLeft: {
    flex: 1,
    marginRight: 12,
  },
  snapshotTitle: {
    fontSize: 18,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#302e2b',
  },
  snapshotDate: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    marginTop: 2,
    marginBottom: 8,
  },
  snapshotNote: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    lineHeight: 20,
    flex: 1,
  },
  addPhotoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    backgroundColor: '#ffffff',
    borderRadius: 9999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  addPhotoText: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#805100',
  },
  snapshotRight: {
    justifyContent: 'center',
  },
  snapshotImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    transform: [{ rotate: '3deg' }],
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
  },
  fabInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
