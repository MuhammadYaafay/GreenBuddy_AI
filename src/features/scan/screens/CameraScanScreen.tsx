import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Camera, Upload, Sun, Target, RotateCcw } from 'lucide-react-native';
import { ScreenContainer, AppHeader, PrimaryButton } from '@/src/shared/components';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';

interface CameraScanScreenProps {
  onCapture: () => void;
  onUpload: () => void;
  onBack: () => void;
}

export function CameraScanScreen({ onCapture, onUpload, onBack }: CameraScanScreenProps) {
  const { colors, shadows } = useTheme();

  const tips = [
    { Icon: Sun, text: 'Ensure good lighting' },
    { Icon: Target, text: 'Capture the full plant' },
    { Icon: RotateCcw, text: 'Try different angles' },
  ];

  return (
    <ScreenContainer scrollable={false}>
      <AppHeader title="Scan Plant" onBack={onBack} />

      <View style={styles.viewfinderContainer}>
        <View
          style={[
            styles.viewfinder,
            { borderColor: colors.primary, backgroundColor: colors.surfaceSecondary },
          ]}
        >
          <Camera size={56} color={colors.textTertiary} strokeWidth={1.5} />
          <Text style={[styles.viewfinderText, { color: colors.textTertiary }]}>
            Point at your plant
          </Text>
        </View>

        <View style={[styles.guideContainer, { backgroundColor: colors.surface, borderColor: colors.borderLight }, shadows.sm]}>
          <Text style={[styles.guideTitle, { color: colors.text }]}>Position Your Plant</Text>
          <Text style={[styles.guideText, { color: colors.textSecondary }]}>
            Make sure the affected area is clearly visible in the frame
          </Text>

          <View style={styles.tips}>
            {tips.map((tip, index) => (
              <View key={index} style={styles.tip}>
                <View style={[styles.tipIconContainer, { backgroundColor: colors.primaryLight }]}>
                  <tip.Icon size={14} color={colors.primary} />
                </View>
                <Text style={[styles.tipText, { color: colors.textSecondary }]}>{tip.text}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={[styles.controls, { backgroundColor: colors.surface, borderTopColor: colors.borderLight }]}>
        <PrimaryButton label="Take Photo" onPress={onCapture} size="lg" icon={<Camera size={18} color={colors.textInverse} />} />
        <TouchableOpacity
          style={[styles.uploadOption, { borderColor: colors.border }]}
          onPress={onUpload}
          activeOpacity={0.7}
        >
          <Upload size={18} color={colors.primary} />
          <Text style={[styles.uploadText, { color: colors.primary }]}>Upload from Gallery</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  viewfinderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.lg,
  },
  viewfinder: {
    width: 260,
    height: 260,
    borderWidth: 3,
    borderRadius: borderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  viewfinderText: {
    ...typography.bodyMedium,
  },
  guideContainer: {
    width: '100%',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    paddingBottom: 14,
    marginTop:-5,
  },
  guideTitle: {
    ...typography.h4,
    marginBottom: spacing.xs,
    marginTop:-9
  },
  guideText: {
    ...typography.bodyMedium,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  tips: {
    gap: spacing.sm,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  tipIconContainer: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipText: {
    ...typography.bodyMedium,
    flex: 1,
  },
  controls: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    gap: spacing.sm,
  },
  uploadOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderWidth: 1.5,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  uploadText: {
    ...typography.bodyMedium,
    fontWeight: '600',
  },
});
