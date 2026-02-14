import React from 'react';
import { View, StyleSheet, Text, Image, ScrollView } from 'react-native';
import { ScreenContainer, AppHeader, PrimaryButton, Card, Badge } from '@/src/shared/components';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';
import { useScansStore } from '@/src/stores/scansStore';

interface ScanResultsScreenProps {
  scanId: string;
  onBack: () => void;
  onViewTreatment: (scanId: string) => void;
  onAskAI: () => void;
}

export function ScanResultsScreen({ scanId, onBack, onViewTreatment, onAskAI }: ScanResultsScreenProps) {
  const { colors } = useTheme();
  const scan = useScansStore((state) => state.scans.find((s) => s.id === scanId));

  if (!scan) {
    return (
      <ScreenContainer scrollable={false}>
        <AppHeader title="Scan Results" onBack={onBack} />
        <Text style={[styles.notFound, { color: colors.textSecondary }]}>Scan not found</Text>
      </ScreenContainer>
    );
  }

  const severityColor = {
    healthy: colors.success,
    mild: colors.warning,
    moderate: colors.warningDark,
    severe: colors.error,
  }[scan.severity];

  return (
    <ScreenContainer scrollable={false}>
      <AppHeader title="Scan Results" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <Image source={{ uri: scan.image }} style={[styles.image, { backgroundColor: colors.surfaceSecondary }]} />

      <Card>
        <View style={styles.diagnosisHeader}>
          <View style={styles.diagnosisContent}>
            <Text style={[styles.diagnosis, { color: colors.text }]}>{scan.diagnosis}</Text>
            <Text style={[styles.plant, { color: colors.textSecondary }]}>{scan.plantName}</Text>
          </View>
          <Badge
            label={scan.severity === 'healthy' ? 'Healthy' : 'Needs Attention'}
            variant={scan.severity === 'healthy' ? 'success' : scan.severity === 'mild' ? 'warning' : 'error'}
          />
        </View>
      </Card>

      <Card>
        <View style={styles.confidenceHeader}>
          <Text style={[styles.confidenceLabel, { color: colors.textSecondary }]}>Confidence Level</Text>
          <Text style={[styles.confidenceValue, { color: colors.primary }]}>{scan.confidence}%</Text>
        </View>
        <View style={[styles.confidenceBar, { backgroundColor: colors.surfaceSecondary }]}>
          <View style={[styles.confidenceFill, { width: `${scan.confidence}%`, backgroundColor: severityColor }]} />
        </View>
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Affected Areas</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>{scan.affectedAreas}</Text>
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Recommended Actions</Text>
        <View style={styles.stepsContainer}>
          {scan.treatmentSteps.slice(0, 3).map((step, index) => (
            <View key={index} style={styles.step}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primaryLight }]}>
                <Text style={[styles.stepNumberText, { color: colors.primary }]}>{index + 1}</Text>
              </View>
              <Text style={[styles.stepText, { color: colors.textSecondary }]}>{step}</Text>
            </View>
          ))}
        </View>
        <Text style={[styles.duration, { color: colors.textTertiary }]}>
          Est. Recovery: {scan.treatmentDuration}
        </Text>
      </Card>

      <View style={styles.actions}>
        <PrimaryButton label="View Full Treatment Plan" onPress={() => onViewTreatment(scan.id)} size="lg" />
        <PrimaryButton label="Ask AI Assistant" onPress={onAskAI} variant="secondary" size="lg" />
      </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  diagnosisHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  diagnosisContent: {
    flex: 1,
    marginRight: spacing.md,
  },
  diagnosis: {
    ...typography.h3,
  },
  plant: {
    ...typography.bodyMedium,
    marginTop: spacing.xs,
  },
  confidenceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  confidenceLabel: {
    ...typography.bodyMedium,
  },
  confidenceValue: {
    ...typography.h4,
  },
  confidenceBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  confidenceFill: {
    height: '100%',
    borderRadius: 4,
  },
  sectionTitle: {
    ...typography.h4,
    marginBottom: spacing.md,
  },
  description: {
    ...typography.body,
    lineHeight: 24,
  },
  stepsContainer: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  step: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    ...typography.smallBold,
  },
  stepText: {
    ...typography.body,
    flex: 1,
    lineHeight: 22,
  },
  duration: {
    ...typography.small,
    fontStyle: 'italic',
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
