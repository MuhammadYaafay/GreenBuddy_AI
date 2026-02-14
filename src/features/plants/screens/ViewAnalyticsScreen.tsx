import React from 'react';
import { View, StyleSheet, Text, FlatList } from 'react-native';
import { TrendingUp, Calendar, Heart, Droplets } from 'lucide-react-native';
import { usePlantsStore } from '@/src/stores/plantsStore';
import { ScreenContainer, AppHeader, Card } from '@/src/shared/components';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';

interface ViewAnalyticsScreenProps {
  plantId: string;
  onBack: () => void;
}

export function ViewAnalyticsScreen({ plantId, onBack }: ViewAnalyticsScreenProps) {
  const { colors, shadows } = useTheme();
  const plant = usePlantsStore((state) => state.getPlantById(plantId));

  if (!plant) {
    return (
      <ScreenContainer noPadding>
        <AppHeader title="Analytics" onBack={onBack} />
        <View style={styles.content}>
        <Text style={[styles.notFound, { color: colors.textSecondary }]}>
          Plant not found
        </Text>
        </View>
      </ScreenContainer>
    );
  }

  const analyticsData = [
    {
      id: '1',
      label: 'Current Health Score',
      value: plant.healthScore.toString(),
      unit: '%',
      icon: Heart,
      color: colors.success,
    },
    {
      id: '2',
      label: 'Watering Frequency',
      value: plant.wateringFrequency,
      unit: '',
      icon: Droplets,
      color: colors.primary,
    },
    {
      id: '3',
      label: 'Sunlight',
      value: plant.sunlight,
      unit: '',
      icon: TrendingUp,
      color: colors.warning,
    },
  ];

  const trends = [
    { date: 'Jan 1', score: 65 },
    { date: 'Jan 8', score: 70 },
    { date: 'Jan 15', score: 75 },
    { date: 'Jan 22', score: 78 },
    { date: 'Today', score: plant.healthScore },
  ];

  return (
    <ScreenContainer scrollable noPadding>
      <AppHeader title="Plant Analytics" onBack={onBack} />

      <View style={styles.content}>

      {/* Health Score Overview */}
      <Card>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Health Score Trend</Text>
        <View style={styles.scoreChart}>
          {trends.map((trend, index) => (
            <View key={index} style={styles.scoreBar}>
              <View
                style={[
                  styles.bar,
                  {
                    height: `${trend.score}%`,
                    backgroundColor: trend.score >= 80 ? colors.success : 
                                      trend.score >= 60 ? colors.warning : colors.error,
                  },
                ]}
              />
              <Text style={[styles.barLabel, { color: colors.textSecondary }]}>
                {trend.date}
              </Text>
            </View>
          ))}
        </View>
      </Card>

      {/* Key Metrics */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Key Metrics
      </Text>
      <FlatList
        data={analyticsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card>
            <View style={styles.metricRow}>
              <View style={[styles.metricIcon, { backgroundColor: `${item.color}15` }]}>
                <item.icon size={20} color={item.color} strokeWidth={2} />
              </View>
              <View style={styles.metricContent}>
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
                  {item.label}
                </Text>
                <View style={styles.metricValue}>
                  <Text style={[styles.metricNumber, { color: colors.text }]}>
                    {item.value}
                  </Text>
                  {item.unit && (
                    <Text style={[styles.metricUnit, { color: colors.textSecondary }]}>
                      {item.unit}
                    </Text>
                  )}
                </View>
              </View>
            </View>
          </Card>
        )}
        scrollEnabled={false}
      />

      {/* Summary */}
      <Card>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Summary</Text>
        <Text style={[styles.summaryText, { color: colors.textSecondary }]}>
          Your {plant.name} has been improving steadily. The health score has increased from 65% to {plant.healthScore}% over the past month. Continue with regular watering every {plant.wateringFrequency} and maintain {plant.sunlight} sunlight exposure.
        </Text>
      </Card>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  notFound: {
    ...typography.body,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
  sectionTitle: {
    ...typography.h4,
    marginBottom: spacing.md,
    marginTop: spacing.md,
  },
  scoreChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: 160,
    marginVertical: spacing.md,
  },
  scoreBar: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: 24,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },
  barLabel: {
    ...typography.caption,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  metricIcon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  metricContent: {
    flex: 1,
  },
  metricLabel: {
    ...typography.small,
  },
  metricValue: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  metricNumber: {
    ...typography.h3,
  },
  metricUnit: {
    ...typography.body,
  },
  summaryText: {
    ...typography.body,
    lineHeight: 24,
  },
});
