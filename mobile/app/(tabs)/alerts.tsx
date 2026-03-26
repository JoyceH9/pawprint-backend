import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ToggleSwitch } from '../../src/components/ui/ToggleSwitch';
import { useAuth } from '../../src/contexts/AuthContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const mockReminders = [
  {
    id: 1,
    title: 'Annual Vet Check-up',
    description: 'Upcoming in 18 days — March 15, 2025',
    reminder_type: 'milestone',
    is_enabled: true,
    color: 'milestone' as const,
  },
  {
    id: 2,
    title: 'Dinner Time',
    description: 'Every day at 6:30 PM',
    reminder_type: 'dinner',
    is_enabled: true,
    color: 'secondary' as const,
  },
  {
    id: 3,
    title: 'Heartworm Pill',
    description: '1st of every month',
    reminder_type: 'medication',
    is_enabled: false,
    color: 'error' as const,
  },
];

const settingsItems = [
  { icon: 'notifications-outline' as const, label: 'Notification Preferences', chevron: true },
  { icon: 'color-palette-outline' as const, label: 'Appearance', chevron: true },
  { icon: 'lock-closed-outline' as const, label: 'Privacy', chevron: true },
];

export default function AlertsScreen() {
  const { user, logout } = useAuth();
  const cardWidth = (SCREEN_WIDTH - 48) / 2;

  const [reminderStates, setReminderStates] = useState<Record<number, boolean>>(
    Object.fromEntries(mockReminders.map((r) => [r.id, r.is_enabled]))
  );

  const toggleReminder = (id: number) => {
    setReminderStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.pageTitle}>Care Schedule</Text>
          <Text style={styles.pageSubtitle}>Manage Coco's reminders</Text>
        </View>

        {/* Hero Reminder Card — Milestone */}
        <LinearGradient
          colors={['#ccfacc', '#beebbf']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.heroCardTop}>
            <View>
              <Text style={styles.heroCardLabel}>NEXT MILESTONE</Text>
              <Text style={styles.heroCardTitle}>{mockReminders[0].title}</Text>
              <Text style={styles.heroCardDesc}>{mockReminders[0].description}</Text>
            </View>
            <ToggleSwitch
              value={reminderStates[1]}
              onValueChange={() => toggleReminder(1)}
            />
          </View>
          <View style={styles.heroCardFooter}>
            <View style={styles.milestoneDaysBadge}>
              <Text style={styles.milestoneDaysNum}>18</Text>
              <Text style={styles.milestoneDaysLabel}>days left</Text>
            </View>
            <Text style={styles.heroCardNote}>Mar 15, 2025 · Happy Paws Clinic</Text>
          </View>
        </LinearGradient>

        {/* 2-column reminder cards */}
        <View style={styles.reminderRow}>
          {/* Dinner Time */}
          <View style={[styles.smallReminderCard, { backgroundColor: '#bceaf6', width: cardWidth }]}>
            <View style={styles.smallReminderTop}>
              <View style={[styles.reminderIcon, { backgroundColor: '#aedce7' }]}>
                <Ionicons name="restaurant" size={20} color="#35626c" />
              </View>
              <ToggleSwitch
                value={reminderStates[2]}
                onValueChange={() => toggleReminder(2)}
              />
            </View>
            <Text style={styles.smallReminderTitle}>{mockReminders[1].title}</Text>
            <Text style={styles.smallReminderDesc}>{mockReminders[1].description}</Text>
          </View>

          {/* Heartworm Pill */}
          <View style={[styles.smallReminderCard, { backgroundColor: 'rgba(249, 86, 48, 0.12)', width: cardWidth }]}>
            <View style={styles.smallReminderTop}>
              <View style={[styles.reminderIcon, { backgroundColor: 'rgba(249, 86, 48, 0.2)' }]}>
                <Ionicons name="medkit" size={20} color="#b02500" />
              </View>
              <ToggleSwitch
                value={reminderStates[3]}
                onValueChange={() => toggleReminder(3)}
              />
            </View>
            <Text style={[styles.smallReminderTitle, { color: '#302e2b' }]}>{mockReminders[2].title}</Text>
            <Text style={styles.smallReminderDesc}>{mockReminders[2].description}</Text>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.settingsSection}>
          {/* User profile row */}
          <View style={styles.userProfileRow}>
            <View style={styles.userAvatar}>
              <Text style={styles.userAvatarText}>
                {user?.email?.charAt(0).toUpperCase() ?? 'U'}
              </Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user?.email?.split('@')[0] ?? 'Pet Owner'}</Text>
              <Text style={styles.userEmail}>{user?.email ?? 'owner@pawprint.app'}</Text>
            </View>
            <TouchableOpacity style={styles.editProfileBtn}>
              <Ionicons name="chevron-forward" size={18} color="#5e5b57" />
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Settings list */}
          {settingsItems.map((item, idx) => (
            <React.Fragment key={item.label}>
              <TouchableOpacity style={styles.settingsItem}>
                <View style={styles.settingsIconContainer}>
                  <Ionicons name={item.icon} size={20} color="#5e5b57" />
                </View>
                <Text style={styles.settingsLabel}>{item.label}</Text>
                {item.chevron && (
                  <Ionicons name="chevron-forward" size={16} color="#b1aca8" />
                )}
              </TouchableOpacity>
              {idx < settingsItems.length - 1 && (
                <View style={[styles.divider, { marginLeft: 52 }]} />
              )}
            </React.Fragment>
          ))}
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutButton} onPress={logout}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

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
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
  },
  pageTitle: {
    fontSize: 28,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#302e2b',
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    marginTop: 2,
  },
  heroCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
  },
  heroCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  heroCardLabel: {
    fontSize: 10,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#39613f',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  heroCardTitle: {
    fontSize: 20,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#302e2b',
    marginBottom: 4,
  },
  heroCardDesc: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
  },
  heroCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  milestoneDaysBadge: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  milestoneDaysNum: {
    fontSize: 22,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#3d6441',
    lineHeight: 24,
  },
  milestoneDaysLabel: {
    fontSize: 10,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
  },
  heroCardNote: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    flex: 1,
  },
  reminderRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  smallReminderCard: {
    borderRadius: 16,
    padding: 16,
  },
  smallReminderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  reminderIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallReminderTitle: {
    fontSize: 15,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#302e2b',
    marginBottom: 4,
  },
  smallReminderDesc: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    lineHeight: 18,
  },
  settingsSection: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingVertical: 8,
    marginBottom: 12,
    overflow: 'hidden',
  },
  userProfileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#feb246',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatarText: {
    fontSize: 20,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#805100',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#302e2b',
    textTransform: 'capitalize',
  },
  userEmail: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    marginTop: 2,
  },
  editProfileBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#e7e1dc',
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  settingsIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#f6f0ea',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsLabel: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'BeVietnamPro_500Medium',
    color: '#302e2b',
  },
  signOutButton: {
    backgroundColor: '#e7e1dc',
    borderRadius: 9999,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 8,
  },
  signOutText: {
    fontSize: 15,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#b02500',
  },
});
