import React, { useState } from 'react';
import { View, StyleSheet, Text, ScrollView, Alert } from 'react-native';
import { useUserStore } from '@/src/stores/userStore';
import { ScreenContainer, AppHeader, Card, PrimaryButton, InputField } from '@/src/shared/components';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';

interface EditProfileScreenProps {
  onBack: () => void;
  onSave?: () => void;
}

export function EditProfileScreen({ onBack, onSave }: EditProfileScreenProps) {
  const { colors } = useTheme();
  const user = useUserStore((state) => state.user);
  const updateUser = useUserStore((state) => state.updateUser);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Please enter your name');
      return;
    }
    if (!email.trim()) {
      Alert.alert('Validation Error', 'Please enter your email');
      return;
    }
    if (!email.includes('@')) {
      Alert.alert('Validation Error', 'Please enter a valid email');
      return;
    }

    setIsSaving(true);
    // Simulate save delay
    setTimeout(() => {
      updateUser({ name, email });
      setIsSaving(false);
      Alert.alert('Success', 'Profile updated successfully');
      onSave?.();
      onBack();
    }, 500);
  };

  return (
    <ScreenContainer scrollable noPadding>
      <AppHeader title="Edit Profile" onBack={onBack} />

      <View style={styles.content}>

      <Card variant="elevated">
        <View style={[styles.avatar, { backgroundColor: colors.primaryLight }]}>
          <Text style={styles.avatarText}>👤</Text>
        </View>
        <Text style={[styles.avatarHint, { color: colors.textSecondary }]}>
          Avatar placeholder
        </Text>
      </Card>

      {/* Form Fields */}
      <Card>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Personal Information</Text>

        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Full Name</Text>
          <InputField
            placeholder="Enter your full name"
            value={name}
            onChangeText={setName}
            editable={!isSaving}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Email Address</Text>
          <InputField
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            editable={!isSaving}
          />
        </View>
      </Card>

      {/* Save Button */}
      <View style={styles.buttonContainer}>
        <PrimaryButton
          label={isSaving ? 'Saving...' : 'Save Changes'}
          onPress={handleSave}
          variant="primary"
          size="lg"
          disabled={isSaving}
        />
        <PrimaryButton
          label="Cancel"
          onPress={onBack}
          variant="outline"
          size="lg"
          disabled={isSaving}
        />
      </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    fontSize: 36,
  },
  avatarHint: {
    ...typography.small,
    textAlign: 'center',
  },
  sectionTitle: {
    ...typography.h4,
    marginBottom: spacing.lg,
  },
  formGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.bodyMedium,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  buttonContainer: {
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
});
