import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { BookOpen, FlaskConical } from 'lucide-react-native';
import { ScreenContainer, AppHeader, PrimaryButton, Card } from '@/src/shared/components';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';

interface RecommendationsScreenProps {
  onBack: () => void;
  onAddToSchedule: () => void;
}

const treatmentPlan = [
  { step: 1, title: 'Isolate the Plant', description: 'Move to a separate location away from other plants to prevent spread', priority: 'High' },
  { step: 2, title: 'Inspect Thoroughly', description: 'Check all leaves and stems for affected areas', priority: 'High' },
  { step: 3, title: 'Apply Treatment', description: 'Use neem oil or fungicide spray as recommended', priority: 'High' },
  { step: 4, title: 'Increase Humidity', description: 'Mist the plant daily or use a humidifier', priority: 'Medium' },
  { step: 5, title: 'Monitor Progress', description: 'Check plant every 2-3 days for improvement', priority: 'Medium' },
];

export function RecommendationsScreen({ onBack, onAddToSchedule }: RecommendationsScreenProps) {
  const { colors } = useTheme();

  return (
    <ScreenContainer scrollable>
      <AppHeader title="Treatment Plan" onBack={onBack} />

      <Card>
        <Text style={[styles.overviewTitle, { color: colors.text }]}>Recovery Timeline</Text>
        <Text style={[styles.timeline, { color: colors.primary }]}>Estimated: 7-14 days</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          Full recovery depends on plant species and treatment adherence. Monitor daily for best results.
        </Text>
      </Card>

      <View style={styles.stepsContainer}>
        {treatmentPlan.map((item) => (
          <Card key={item.step}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primaryLight }]}>
                <Text style={[styles.stepNumberText, { color: colors.primary }]}>{item.step}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={[styles.stepTitle, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.stepDescription, { color: colors.textSecondary }]}>
                  {item.description}
                </Text>
              </View>
              <View
                style={[
                  styles.priorityBadge,
                  { backgroundColor: item.priority === 'High' ? colors.errorLight : colors.warningLight },
                ]}
              >
                <Text
                  style={[
                    styles.priorityText,
                    { color: item.priority === 'High' ? colors.errorDark : colors.warningDark },
                  ]}
                >
                  {item.priority}
                </Text>
              </View>
            </View>
          </Card>
        ))}
      </View>

      <Card>
        <Text style={[styles.sourcesTitle, { color: colors.text }]}>Verified Sources</Text>
        <View style={styles.sourceItem}>
          <View style={[styles.sourceIconContainer, { backgroundColor: colors.primaryLight }]}>
            <BookOpen size={18} color={colors.primary} />
          </View>
          <View>
            <Text style={[styles.sourceName, { color: colors.text }]}>Plant Disease Handbook</Text>
            <Text style={[styles.sourceAuthor, { color: colors.textSecondary }]}>
              Cornell University Extension
            </Text>
          </View>
        </View>
        <View style={[styles.sourceItem, { marginTop: spacing.md }]}>
          <View style={[styles.sourceIconContainer, { backgroundColor: colors.primaryLight }]}>
            <FlaskConical size={18} color={colors.primary} />
          </View>
          <View>
            <Text style={[styles.sourceName, { color: colors.text }]}>Organic Plant Care Guide</Text>
            <Text style={[styles.sourceAuthor, { color: colors.textSecondary }]}>
              USDA Agricultural Resources
            </Text>
          </View>
        </View>
      </Card>

      <View style={styles.actions}>
        <PrimaryButton label="Add to Schedule" onPress={onAddToSchedule} size="lg" />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  overviewTitle: {
    ...typography.h4,
    marginBottom: spacing.sm,
  },
  timeline: {
    ...typography.h3,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    lineHeight: 24,
  },
  stepsContainer: {
    marginTop: spacing.sm,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  stepNumber: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    ...typography.h4,
    fontWeight: '700',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    ...typography.bodyMedium,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  stepDescription: {
    ...typography.small,
    lineHeight: 20,
  },
  priorityBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  priorityText: {
    ...typography.caption,
    fontWeight: '600',
  },
  sourcesTitle: {
    ...typography.h4,
    marginBottom: spacing.md,
  },
  sourceItem: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  sourceIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sourceName: {
    ...typography.bodyMedium,
    fontWeight: '600',
  },
  sourceAuthor: {
    ...typography.small,
    marginTop: 2,
  },
  actions: {
    marginBottom: spacing.xxl,
  },
});
