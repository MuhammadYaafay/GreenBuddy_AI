import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Camera, MapPin, FileText } from 'lucide-react-native';
import { usePlantsStore } from '@/src/stores/plantsStore';
import { ScreenContainer, AppHeader, InputField, PrimaryButton } from '@/src/shared/components';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';
import { validatePlantName } from '@/src/shared/utils';

interface AddPlantScreenProps {
  onSuccess: () => void;
  onCancel: () => void;
}

type PlantType = 'Succulent' | 'Fern' | 'Flowering' | 'Vegetable' | 'Herb' | 'Tree';
type Location = 'Indoor' | 'Outdoor';

const plantTypes: PlantType[] = ['Succulent', 'Fern', 'Flowering', 'Vegetable', 'Herb', 'Tree'];

export function AddPlantScreen({ onSuccess, onCancel }: AddPlantScreenProps) {
  const { colors } = useTheme();
  const [name, setName] = useState('');
  const [type, setType] = useState<PlantType>('Flowering');
  const [location, setLocation] = useState<Location>('Indoor');
  const [sunlight, setSunlight] = useState('');
  const [wateringFrequency, setWateringFrequency] = useState('');
  const [fertilizeFrequency, setFertilizeFrequency] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const addPlant = usePlantsStore((state) => state.addPlant);

  const handleUploadPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setErrors((prev) => ({ ...prev, photo: 'Photo permission is required to upload.' }));
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
      aspect: [4, 3],
      base64: true,
    });

    if (!result.canceled && result.assets.length > 0) {
      const asset = result.assets[0];
      if (asset.base64) {
        const mimeType = asset.mimeType || 'image/jpeg';
        setSelectedImage(`data:${mimeType};base64,${asset.base64}`);
      } else {
        // Fallback to URI for preview if base64 wasn't returned
        setSelectedImage(asset.uri);
      }
      setErrors((prev) => ({ ...prev, photo: '' }));
    }
  };

  const handleAddPlant = async () => {
    const newErrors: Record<string, string> = {};
    if (!validatePlantName(name)) newErrors.name = 'Plant name must be at least 2 characters';
    if (!sunlight.trim()) newErrors.sunlight = 'Sunlight requirement is required';
    if (!wateringFrequency.trim()) newErrors.wateringFrequency = 'Watering frequency is required';
    if (!fertilizeFrequency.trim()) newErrors.fertilizeFrequency = 'Fertilizing frequency is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    try {
      await addPlant({
        name: name.trim(),
        type,
        location,
        image: selectedImage ?? undefined,
        sunlight: sunlight.trim(),
        wateringFrequency: wateringFrequency.trim(),
        fertilizeFrequency: fertilizeFrequency.trim(),
        notes: notes.trim() || undefined,
      });
      onSuccess();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create plant. Please try again.';
      setErrors((prev) => ({ ...prev, name: message }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer scrollable noPadding>
      <AppHeader title="Add Plant" onBack={onCancel} />

      <View style={styles.content}>
      <View style={styles.form}>
        <InputField
          label="Plant Name"
          placeholder="e.g., My Monstera"
          value={name}
          onChangeText={(text) => {
            setName(text);
            setErrors({ ...errors, name: '' });
          }}
          error={errors.name}
          icon={<FileText size={18} color={colors.textTertiary} />}
        />

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.text }]}>Plant Type</Text>
          <View style={styles.typeGrid}>
            {plantTypes.map((t) => (
              <TouchableOpacity
                key={t}
                style={[
                  styles.typeButton,
                  { borderColor: colors.border, backgroundColor: colors.surface },
                  type === t && { backgroundColor: colors.primary, borderColor: colors.primary },
                ]}
                onPress={() => setType(t)}
              >
                <Text
                  style={[
                    styles.typeButtonText,
                    { color: colors.text },
                    type === t && { color: colors.textInverse },
                  ]}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.text }]}>Location</Text>
          <View style={styles.locationButtons}>
            {(['Indoor', 'Outdoor'] as Location[]).map((loc) => (
              <TouchableOpacity
                key={loc}
                style={[
                  styles.locationButton,
                  { borderColor: colors.border, backgroundColor: colors.surface },
                  location === loc && { backgroundColor: colors.primary, borderColor: colors.primary },
                ]}
                onPress={() => setLocation(loc)}
              >
                <MapPin
                  size={16}
                  color={location === loc ? colors.textInverse : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.locationButtonText,
                    { color: colors.text },
                    location === loc && { color: colors.textInverse },
                  ]}
                >
                  {loc}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.text }]}>Photo (Optional)</Text>
          <TouchableOpacity
            style={[styles.uploadButton, { borderColor: colors.border, backgroundColor: colors.surfaceSecondary }]}
            onPress={handleUploadPhoto}
            activeOpacity={0.7}
          >
            {selectedImage ? (
              <>
                <Image source={{ uri: selectedImage }} style={styles.previewImage} />
                <Text style={[styles.uploadText, { color: colors.textSecondary }]}>Change Photo</Text>
              </>
            ) : (
              <>
                <Camera size={24} color={colors.textTertiary} />
                <Text style={[styles.uploadText, { color: colors.textSecondary }]}> 
                  Upload Photo
                </Text>
              </>
            )}
          </TouchableOpacity>
          {!!errors.photo && <Text style={[styles.uploadError, { color: colors.error }]}>{errors.photo}</Text>}
        </View>

        <InputField
          label="Notes (Optional)"
          placeholder="Add any additional notes about your plant..."
          value={notes}
          onChangeText={setNotes}
          multiline
        />

        <InputField
          label="Sunlight"
          placeholder="e.g., Bright indirect light"
          value={sunlight}
          onChangeText={(text) => {
            setSunlight(text);
            setErrors((prev) => ({ ...prev, sunlight: '' }));
          }}
          error={errors.sunlight}
        />

        <InputField
          label="Watering Frequency"
          placeholder="e.g., Every 5-7 days"
          value={wateringFrequency}
          onChangeText={(text) => {
            setWateringFrequency(text);
            setErrors((prev) => ({ ...prev, wateringFrequency: '' }));
          }}
          error={errors.wateringFrequency}
        />

        <InputField
          label="Fertilizing Frequency"
          placeholder="e.g., Monthly"
          value={fertilizeFrequency}
          onChangeText={(text) => {
            setFertilizeFrequency(text);
            setErrors((prev) => ({ ...prev, fertilizeFrequency: '' }));
          }}
          error={errors.fertilizeFrequency}
        />

        <View style={styles.buttonContainer}>
          <PrimaryButton label="Add Plant" onPress={handleAddPlant} loading={isLoading} size="lg" />
          <PrimaryButton label="Cancel" onPress={onCancel} variant="outline" size="lg" />
        </View>
      </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  form: {
    flex: 1,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    ...typography.h4,
    marginBottom: spacing.md,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  typeButton: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1.5,
  },
  typeButtonText: {
    ...typography.smallBold,
  },
  locationButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  locationButton: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  locationButtonText: {
    ...typography.bodyMedium,
    fontWeight: '600',
  },
  uploadButton: {
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  uploadText: {
    ...typography.bodyMedium,
    fontWeight: '600',
  },
  previewImage: {
    width: '100%',
    height: 140,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },
  uploadError: {
    ...typography.small,
    marginTop: spacing.xs,
  },
  buttonContainer: {
    gap: spacing.sm,
    marginBottom: spacing.xxl,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
});
