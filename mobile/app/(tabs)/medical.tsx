import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const mockVaccinations = [
  {
    id: 1,
    vaccine_name: 'Rabies Vaccine',
    administered_date: 'Mar 15, 2024',
    next_due_date: 'Mar 15, 2025',
    clinic: 'Happy Paws Veterinary Clinic',
    notes: 'No adverse reactions noted. Next booster due in 12 months.',
  },
  {
    id: 2,
    vaccine_name: 'DHPP Combo',
    administered_date: 'Jan 8, 2024',
    next_due_date: 'Jan 8, 2025',
    clinic: 'City Animal Hospital',
    notes: 'Distemper, Hepatitis, Parainfluenza & Parvovirus combined vaccine.',
  },
  {
    id: 3,
    vaccine_name: 'Bordetella',
    administered_date: 'Nov 20, 2023',
    next_due_date: 'Nov 20, 2024',
    clinic: 'PetCare Wellness Center',
    notes: 'Kennel cough prevention. Administered intranasally.',
  },
];

const mockDewormings = [
  {
    id: 1,
    medication_name: 'Drontal Plus',
    administered_date: 'Feb 10, 2024',
    weight_at_time: 28.2,
    next_due_date: 'May 10, 2024',
  },
  {
    id: 2,
    medication_name: 'Milbemax',
    administered_date: 'Nov 5, 2023',
    weight_at_time: 27.8,
    next_due_date: 'Feb 5, 2024',
  },
];

const mockVetVisits = [
  {
    id: 1,
    visit_date: 'Mar 15, 2024',
    reason: 'Annual check-up & vaccination',
    notes: 'All vitals normal. Weight stable at 28.5 kg. Dental health good.',
    vet_name: 'Dr. Sarah Chen',
    status: 'COMPLETED',
  },
  {
    id: 2,
    visit_date: 'Jan 22, 2024',
    reason: 'Ear infection treatment',
    notes: 'Mild otitis externa. Prescribed Otomax ear drops for 7 days.',
    vet_name: 'Dr. Michael Park',
    status: 'COMPLETED',
  },
  {
    id: 3,
    visit_date: 'Sep 5, 2023',
    reason: 'Spay surgery follow-up',
    notes: 'Recovery complete. Wound healed well. Cleared for full activity.',
    vet_name: 'Dr. Sarah Chen',
    status: 'ARCHIVED',
  },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  COMPLETED: { bg: '#ccfacc', text: '#3d6441' },
  ARCHIVED: { bg: '#ede7e2', text: '#5e5b57' },
};

export default function MedicalScreen() {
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
          <Text style={styles.pageTitle}>Medical</Text>
          <Text style={styles.pageSubtitle}>Coco's health records</Text>
        </View>

        {/* Bento Row */}
        <View style={styles.bentoRow}>
          {/* Vaccines Up-to-date */}
          <View style={[styles.bentoCard, { backgroundColor: '#ccfacc', width: bentoSize, height: bentoSize }]}>
            <Text style={styles.bentoLabel}>VACCINES</Text>
            <Text style={styles.bentoTitle}>Up-to-date</Text>
            <Text style={styles.bentoSub}>Next: Mar 2025</Text>
            <View style={styles.bentoDecoIcon}>
              <Ionicons name="shield-checkmark" size={56} color="#beebbf" />
            </View>
            <View style={styles.bentoCheckBadge}>
              <Ionicons name="checkmark-circle" size={22} color="#3d6441" />
            </View>
          </View>

          {/* Last Deworming */}
          <View style={[styles.bentoCard, { backgroundColor: '#bceaf6', width: bentoSize, height: bentoSize }]}>
            <Text style={[styles.bentoLabel, { color: '#2a5862' }]}>DEWORMING</Text>
            <Text style={[styles.bentoTitle, { color: '#2a5862' }]}>Last Dose</Text>
            <Text style={[styles.bentoDate, { color: '#2a5862' }]}>Feb 10, 2024</Text>
            <Text style={[styles.bentoSub, { color: '#2a5862' }]}>Drontal Plus</Text>
            <View style={styles.nextDue}>
              <Text style={[styles.nextDueText, { color: '#2a5862' }]}>Next: May 2024</Text>
            </View>
          </View>
        </View>

        {/* Recent Vaccinations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Vaccinations</Text>
          {mockVaccinations.map((v) => (
            <View key={v.id} style={styles.vaccinationCard}>
              <View style={styles.vaccinationHeader}>
                <Text style={styles.vaccineName}>{v.vaccine_name}</Text>
                <View style={styles.dateChip}>
                  <Text style={styles.dateChipText}>{v.administered_date}</Text>
                </View>
              </View>
              <Text style={styles.clinicName}>{v.clinic}</Text>
              {v.notes && <Text style={styles.vaccinationNotes}>{v.notes}</Text>}
              {v.next_due_date && (
                <View style={styles.nextDueRow}>
                  <Ionicons name="time-outline" size={13} color="#5e5b57" />
                  <Text style={styles.nextDueSmall}>Next due: {v.next_due_date}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Deworming History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Deworming History</Text>
          {mockDewormings.map((d, idx) => (
            <View
              key={d.id}
              style={[
                styles.dewormingItem,
                idx < mockDewormings.length - 1 && styles.dewormingItemBorder,
              ]}
            >
              <View style={[styles.dewormingDot, { backgroundColor: '#bceaf6' }]}>
                <Ionicons name="medical-outline" size={16} color="#35626c" />
              </View>
              <View style={styles.dewormingInfo}>
                <Text style={styles.dewormingMed}>{d.medication_name}</Text>
                <Text style={styles.dewormingDate}>{d.administered_date}</Text>
                {d.weight_at_time && (
                  <Text style={styles.dewormingWeight}>Weight: {d.weight_at_time} kg</Text>
                )}
              </View>
              {d.next_due_date && (
                <View style={styles.dewormingNextDue}>
                  <Text style={styles.dewormingNextDueLabel}>Next</Text>
                  <Text style={styles.dewormingNextDueDate}>{d.next_due_date}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Vet Visits Timeline */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vet Visits</Text>
          {mockVetVisits.map((visit, idx) => {
            const statusStyle = statusColors[visit.status || 'COMPLETED'];
            const isLast = idx === mockVetVisits.length - 1;
            return (
              <View key={visit.id} style={styles.vetTimelineItem}>
                {/* Left: line + dot */}
                <View style={styles.vetTimelineLeft}>
                  <View style={styles.vetDot} />
                  {!isLast && <View style={styles.vetLine} />}
                </View>

                {/* Right: card */}
                <View style={styles.vetCard}>
                  <View style={styles.vetCardHeader}>
                    <Text style={styles.vetDate}>{visit.visit_date}</Text>
                    <View style={[styles.statusChip, { backgroundColor: statusStyle.bg }]}>
                      <Text style={[styles.statusText, { color: statusStyle.text }]}>
                        {visit.status}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.vetReason}>{visit.reason}</Text>
                  {visit.vet_name && (
                    <View style={styles.vetNameRow}>
                      <Ionicons name="person-circle-outline" size={14} color="#5e5b57" />
                      <Text style={styles.vetName}>{visit.vet_name}</Text>
                    </View>
                  )}
                  {visit.notes && (
                    <Text style={styles.vetNotes}>{visit.notes}</Text>
                  )}
                </View>
              </View>
            );
          })}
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
  bentoRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  bentoCard: {
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  bentoLabel: {
    fontSize: 10,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#39613f',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  bentoTitle: {
    fontSize: 20,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#39613f',
    marginTop: 6,
  },
  bentoDate: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    marginTop: 6,
  },
  bentoSub: {
    fontSize: 11,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#39613f',
    opacity: 0.7,
    marginTop: 4,
  },
  bentoDecoIcon: {
    position: 'absolute',
    bottom: -8,
    right: -8,
    opacity: 0.6,
  },
  bentoCheckBadge: {
    position: 'absolute',
    bottom: 14,
    right: 14,
  },
  nextDue: {
    position: 'absolute',
    bottom: 14,
    left: 16,
    right: 16,
  },
  nextDueText: {
    fontSize: 11,
    fontFamily: 'BeVietnamPro_500Medium',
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
  vaccinationCard: {
    backgroundColor: '#f6f0ea',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  vaccinationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  vaccineName: {
    fontSize: 15,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#302e2b',
    flex: 1,
    marginRight: 8,
  },
  dateChip: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  dateChipText: {
    fontSize: 11,
    fontFamily: 'BeVietnamPro_500Medium',
    color: '#5e5b57',
  },
  clinicName: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_500Medium',
    color: '#5e5b57',
    marginBottom: 4,
  },
  vaccinationNotes: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    fontStyle: 'italic',
    lineHeight: 18,
    marginBottom: 4,
  },
  nextDueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  nextDueSmall: {
    fontSize: 11,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
  },
  dewormingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  dewormingItemBorder: {
    marginBottom: 0,
    borderBottomWidth: 0,
  },
  dewormingDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dewormingInfo: {
    flex: 1,
  },
  dewormingMed: {
    fontSize: 15,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#302e2b',
  },
  dewormingDate: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    marginTop: 2,
  },
  dewormingWeight: {
    fontSize: 11,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#b1aca8',
    marginTop: 2,
  },
  dewormingNextDue: {
    alignItems: 'flex-end',
  },
  dewormingNextDueLabel: {
    fontSize: 10,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#b1aca8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  dewormingNextDueDate: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#5e5b57',
    marginTop: 2,
  },
  vetTimelineItem: {
    flexDirection: 'row',
    marginBottom: 0,
  },
  vetTimelineLeft: {
    width: 24,
    alignItems: 'center',
    paddingTop: 6,
  },
  vetDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#feb246',
    borderWidth: 2,
    borderColor: '#805100',
  },
  vetLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#e2dcd6',
    marginTop: 4,
    marginBottom: 4,
  },
  vetCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginLeft: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2dcd6',
  },
  vetCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  vetDate: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#5e5b57',
  },
  statusChip: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  statusText: {
    fontSize: 10,
    fontFamily: 'BeVietnamPro_600SemiBold',
    letterSpacing: 0.5,
  },
  vetReason: {
    fontSize: 15,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: '#302e2b',
    marginBottom: 6,
  },
  vetNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
  },
  vetName: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_500Medium',
    color: '#5e5b57',
  },
  vetNotes: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: '#5e5b57',
    lineHeight: 18,
  },
});
