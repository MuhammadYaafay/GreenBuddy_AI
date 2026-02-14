import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Text, Animated } from 'react-native';
import { ScreenContainer, PrimaryButton, AppHeader } from '@/src/shared/components';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';
import { Check, Loader } from 'lucide-react-native';

interface ProcessingScanScreenProps {
  onComplete: () => void;
  onCancel: () => void;
}

const processingSteps = [
  'Analyzing image...',
  'Identifying plant species...',
  'Checking health indicators...',
  'Generating diagnosis...',
];

export function ProcessingScanScreen({ onComplete, onCancel }: ProcessingScanScreenProps) {
  const { colors } = useTheme();
  const [currentStep, setCurrentStep] = useState(0);
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: (currentStep + 1) / processingSteps.length,
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [currentStep]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev + 1 >= processingSteps.length) {
          onComplete();
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [onComplete]);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <ScreenContainer scrollable={false}>
      <AppHeader title="Analyzing Plant" />
      <View style={styles.container}>
        <View style={styles.content}>
          <Animated.View style={{ transform: [{ rotate: rotation }] }}>
            <Loader size={48} color={colors.primary} strokeWidth={2} />
          </Animated.View>

          <Text style={[styles.title, { color: colors.text }]}>Analyzing Your Plant</Text>

          <View style={[styles.progressBarBg, { backgroundColor: colors.surfaceSecondary }]}>
            <Animated.View
              style={[styles.progressBarFill, { width: progressWidth, backgroundColor: colors.primary }]}
            />
          </View>

          <Text style={[styles.percentage, { color: colors.primary }]}>
            {Math.round(((currentStep + 1) / processingSteps.length) * 100)}%
          </Text>

          <View style={[styles.stepsContainer, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
            {processingSteps.map((step, index) => (
              <View
                key={index}
                style={[
                  styles.stepItem,
                  index === currentStep && [styles.stepActive, { backgroundColor: colors.primaryLighter }],
                ]}
              >
                <View style={styles.stepStatus}>
                  {index < currentStep ? (
                    <View style={[styles.checkCircle, { backgroundColor: colors.success }]}>
                      <Check size={12} color={colors.textInverse} />
                    </View>
                  ) : index === currentStep ? (
                    <View style={[styles.activeDot, { backgroundColor: colors.primary }]} />
                  ) : (
                    <View style={[styles.pendingDot, { backgroundColor: colors.border }]} />
                  )}
                </View>
                <Text
                  style={[
                    styles.stepText,
                    { color: colors.textSecondary },
                    index <= currentStep && { color: colors.text, fontWeight: '600' },
                  ]}
                >
                  {step}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <PrimaryButton label="Cancel" onPress={onCancel} variant="outline" size="lg" />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...typography.h2,
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  progressBarBg: {
    width: '100%',
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  percentage: {
    ...typography.h4,
    marginBottom: spacing.xl,
  },
  stepsContainer: {
    width: '100%',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    gap: spacing.xs,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
    gap: spacing.sm,
  },
  stepActive: {},
  stepStatus: {
    width: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  pendingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  stepText: {
    ...typography.bodyMedium,
    flex: 1,
  },
});
