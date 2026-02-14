import React from 'react';
import { View, StyleSheet, Image, Text } from 'react-native';
import { usePlantsStore } from '@/src/stores/plantsStore';
import { ScreenContainer, AppHeader, PrimaryButton, Card } from '@/src/shared/components';
import { HealthDial, StatCard, HealthBadge } from '../components';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';
import { getDaysUntil } from '@/src/shared/utils';

interface PlantDetailsScreenProps {
  plantId: string;
  onBack: () => void;
  onScan?: (plantId: string) => void;
  onChat?: () => void;
  onAnalytics?: (plantId: string) => void;
  onViewScanHistory?: () => void;
}

export function PlantDetailsScreen({
  plantId,
  onBack,
  onScan = () => {},
  onChat = () => {},
  onAnalytics = () => {},
  onViewScanHistory = () => {},
}: PlantDetailsScreenProps) {
  const { colors } = useTheme();
  const plant = usePlantsStore((state) => state.getPlantById(plantId));

  if (!plant) {
    return (
      <ScreenContainer>
        <AppHeader title="Plant Details" onBack={onBack} />
        <Text style={[styles.notFound, { color: colors.textSecondary }]}>
          Plant not found
        </Text>
      </ScreenContainer>
    );
  }

  const daysUntilWater = getDaysUntil(plant.nextWaterDate);

  return (
    <ScreenContainer scrollable noPadding>
      <AppHeader title={plant.name} onBack={onBack} transparent />

      <Image source={{ uri: plant.image }} style={styles.banner} />

      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={[styles.title, { color: colors.text }]}>{plant.name}</Text>
            <Text style={[styles.type, { color: colors.textSecondary }]}>
              {plant.type} -- {plant.location}
            </Text>
          </View>
          <HealthBadge score={plant.healthScore} />
        </View>

        <View style={styles.dialContainer}>
          <HealthDial score={plant.healthScore} size={140} />
        </View>

        <Card>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Care Information</Text>
          <View style={styles.statsRow}>
            <StatCard icon={'W'} label="Watering" value={daysUntilWater.toString()} unit="days" />
            <StatCard icon={'S'} label="Sunlight" value={plant.sunlight} />
          </View>
          <View style={styles.statsRow}>
            <StatCard icon={'F'} label="Fertilizer" value={plant.fertilizeFrequency} />
            <StatCard icon={'R'} label="Repeat" value={plant.wateringFrequency} />
          </View>
        </Card>

        <Card>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Notes</Text>
          <Text style={[styles.notes, { color: colors.textSecondary }]}>{plant.notes}</Text>
        </Card>

        <View style={styles.actions}>
          <PrimaryButton label="Scan Plant" onPress={() => onScan(plant.id)} variant="primary" />
          <PrimaryButton label="Ask AI" onPress={onChat} variant="secondary" />
          <PrimaryButton label="View Analytics" onPress={() => onAnalytics(plant.id)} variant="outline" />
          <PrimaryButton label="Scan History" onPress={onViewScanHistory} variant="outline" />
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  banner: {
    width: '100%',
    height: 240,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
  },
  contentContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  headerText: {
    flex: 1,
    marginRight: spacing.md,
  },
  title: {
    ...typography.h2,
  },
  type: {
    ...typography.bodyMedium,
    marginTop: spacing.xs,
  },
  dialContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h4,
    marginBottom: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  notes: {
    ...typography.body,
    lineHeight: 24,
  },
  notFound: {
    ...typography.body,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
  actions: {
    gap: spacing.sm,
    marginBottom: spacing.xxl,
  },
});
