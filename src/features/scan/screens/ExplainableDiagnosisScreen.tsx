import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { BookOpen, Globe } from 'lucide-react-native';
import { ScreenContainer, AppHeader, Card } from '@/src/shared/components';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';
import { ScrollView } from 'react-native';

interface ExplainableDiagnosisScreenProps {
  onBack: () => void;
}

export function ExplainableDiagnosisScreen({ onBack }: ExplainableDiagnosisScreenProps) {
  const { colors } = useTheme();

  const features = [
    { name: 'Leaf Color', score: 87 },
    { name: 'Texture Pattern', score: 92 },
    { name: 'Shape Deformation', score: 78 },
    { name: 'Overall Health', score: 85 },
  ];

  const heatmapColors = [
    '#FFE5E5', '#FFB3B3', '#E5F5E5',
    '#FFD9B3', '#FFA5A5', '#FF7070',
    '#B3E5FC', '#FFE5E5', '#FFFFCC',
  ];

  return (
    <ScreenContainer scrollable={false}>
      <AppHeader title="Diagnosis Explanation" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

      <Card>
        <Text style={[styles.title, { color: colors.text }]}>Visual Analysis</Text>
        <View style={styles.heatmapGrid}>
          {heatmapColors.map((color, index) => (
            <View key={index} style={[styles.heatmapCell, { backgroundColor: color }]} />
          ))}
        </View>
        <Text style={[styles.heatmapLabel, { color: colors.textTertiary }]}>
          Affected regions (red = severe, yellow = mild)
        </Text>
      </Card>

      <Card>
        <Text style={[styles.title, { color: colors.text }]}>Confidence Breakdown</Text>
        <View style={styles.features}>
          {features.map((feature, index) => (
            <View key={index} style={styles.feature}>
              <View style={styles.featureHeader}>
                <Text style={[styles.featureName, { color: colors.text }]}>{feature.name}</Text>
                <Text style={[styles.featureScore, { color: colors.primary }]}>{feature.score}%</Text>
              </View>
              <View style={[styles.progressBar, { backgroundColor: colors.surfaceSecondary }]}>
                <View
                  style={[styles.progressFill, { width: `${feature.score}%`, backgroundColor: colors.primary }]}
                />
              </View>
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <Text style={[styles.title, { color: colors.text }]}>Detailed Explanation</Text>
        <Text style={[styles.explanation, { color: colors.textSecondary }]}>
          The analysis detected several indicators of plant stress. The leaf discoloration pattern suggests possible nutrient deficiency or disease. The texture analysis found unusual patterns consistent with fungal infection. Based on the combination of visual cues, our AI model is 87% confident in this diagnosis.
        </Text>
      </Card>

      <Card>
        <Text style={[styles.title, { color: colors.text }]}>Verified Sources</Text>
        <View style={styles.sourcesList}>
          <View style={styles.source}>
            <View style={[styles.sourceIconContainer, { backgroundColor: colors.primaryLight }]}>
              <BookOpen size={18} color={colors.primary} />
            </View>
            <View style={styles.sourceContent}>
              <Text style={[styles.sourceName, { color: colors.text }]}>Plant Disease Database</Text>
              <Text style={[styles.sourceDesc, { color: colors.textSecondary }]}>Cornell University Extension</Text>
            </View>
          </View>
          <View style={styles.source}>
            <View style={[styles.sourceIconContainer, { backgroundColor: colors.primaryLight }]}>
              <Globe size={18} color={colors.primary} />
            </View>
            <View style={styles.sourceContent}>
              <Text style={[styles.sourceName, { color: colors.text }]}>Plant Health Guide</Text>
              <Text style={[styles.sourceDesc, { color: colors.textSecondary }]}>USDA Agricultural Resources</Text>
            </View>
          </View>
        </View>
      </Card>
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
  title: {
    ...typography.h4,
    marginBottom: spacing.md,
  },
  heatmapGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: borderRadius.sm,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  heatmapCell: {
    width: '33.33%',
    height: 44,
  },
  heatmapLabel: {
    ...typography.caption,
    textAlign: 'center',
  },
  features: {
    gap: spacing.md,
  },
  feature: {
    gap: spacing.sm,
  },
  featureHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  featureName: {
    ...typography.bodyMedium,
  },
  featureScore: {
    ...typography.bodyMedium,
    fontWeight: '700',
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  explanation: {
    ...typography.body,
    lineHeight: 24,
  },
  sourcesList: {
    gap: spacing.md,
  },
  source: {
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
  sourceContent: {
    flex: 1,
  },
  sourceName: {
    ...typography.bodyMedium,
    fontWeight: '600',
  },
  sourceDesc: {
    ...typography.small,
    marginTop: 2,
  },
});
