import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Text } from 'react-native';
import { Plus } from 'lucide-react-native';
import { usePlantsStore } from '@/src/stores/plantsStore';
import { ScreenContainer, AppHeader } from '@/src/shared/components';
import { PlantCard } from '../components/PlantCard';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';

interface MyPlantsScreenProps {
  onBack: () => void;
  onAddPlant: () => void;
  onSelectPlant: (plantId: string) => void;
}

export function MyPlantsScreen({ onBack, onAddPlant, onSelectPlant }: MyPlantsScreenProps) {
  const { colors, shadows } = useTheme();
  const plants = usePlantsStore((state) => state.plants);
  const [filter, setFilter] = useState<'all' | 'healthy' | 'needs-care'>('all');

  const filteredPlants = plants.filter((plant) => {
    if (filter === 'healthy') return plant.healthScore >= 80;
    if (filter === 'needs-care') return plant.healthScore < 80;
    return true;
  });

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'healthy', label: 'Healthy' },
    { key: 'needs-care', label: 'Needs Care' },
  ] as const;

  return (
    <ScreenContainer scrollable={false}>
      <AppHeader title="My Plants" onBack={onBack} />

      <View style={[styles.filterContainer, { backgroundColor: colors.background }]}>
        {filters.map((f) => (
          <TouchableOpacity
            key={f.key}
            style={[
              styles.filterChip,
              { borderColor: colors.border, backgroundColor: colors.surface },
              filter === f.key && { backgroundColor: colors.primary, borderColor: colors.primary },
            ]}
            onPress={() => setFilter(f.key)}
          >
            <Text
              style={[
                styles.filterText,
                { color: colors.text },
                filter === f.key && { color: colors.textInverse },
              ]}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredPlants}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlantCard plant={item} onPress={() => onSelectPlant(item.id)} />
        )}
        contentContainerStyle={styles.listContent}
      />

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary }, shadows.lg]}
        onPress={onAddPlant}
        activeOpacity={0.8}
      >
        <Plus size={24} color={colors.textInverse} />
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    paddingTop:spacing.xs,
    gap: spacing.sm,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1.5,
  },
  filterText: {
    ...typography.smallBold,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    paddingBottom: spacing.xxxl + spacing.xl,
  },
  fab: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
