import React from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity } from 'react-native';
import { Calendar, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react-native';
import { useScansStore } from '@/src/stores/scansStore';
import { ScreenContainer, AppHeader, Card, Badge } from '@/src/shared/components';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';
import { scansData } from '@/src/features/scan/data/scans.mock';

interface PlantScanHistoryScreenProps {
  plantId: string;
  onBack: () => void;
  onSelectScan?: (scanId: string) => void;
}

export function PlantScanHistoryScreen({
  plantId,
  onBack,
  onSelectScan,
}: PlantScanHistoryScreenProps) {
  const { colors } = useTheme();
  // Use mock data if store is empty
  const storeScans = useScansStore((state) =>
    state.scans.filter((scan) => scan.plantId === plantId)
  );
  const scans = storeScans.length > 0 ? storeScans : scansData.filter((scan) => scan.plantId === plantId);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (severity: string) => {
    switch (severity) {
      case 'healthy':
        return colors.success;
      case 'mild':
        return colors.warning;
      case 'moderate':
      case 'severe':
        return colors.error;
      default:
        return colors.textSecondary;
    }
  };

  const getStatusIcon = (severity: string) => {
    switch (severity) {
      case 'healthy':
        return CheckCircle;
      case 'mild':
      case 'moderate':
      case 'severe':
        return AlertCircle;
      default:
        return TrendingUp;
    }
  };

  const getSeverityBadgeVariant = (severity: string): 'success' | 'warning' | 'error' => {
    switch (severity) {
      case 'healthy':
        return 'success';
      case 'mild':
      case 'moderate':
        return 'warning';
      case 'severe':
        return 'error';
      default:
        return 'warning';
    }
  };

  return (
    <ScreenContainer scrollable={false}>
      <AppHeader title="Scan History" onBack={onBack} />

      {scans.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>
            No scans yet
          </Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Scan your plant to see health diagnostics here
          </Text>
        </View>
      ) : (
        <FlatList
          data={scans.sort((a, b) => 
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
          )}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const StatusIcon = getStatusIcon(item.severity);
            const statusColor = getStatusColor(item.severity);
            const badgeVariant = getSeverityBadgeVariant(item.severity);

            return (
              <TouchableOpacity
                onPress={() => onSelectScan?.(item.id)}
                activeOpacity={0.7}
              >
                <Card>
                  <View style={styles.scanHeader}>
                    <View style={styles.scanInfo}>
                      <View style={[styles.statusIcon, { backgroundColor: `${statusColor}15` }]}>
                        <StatusIcon size={18} color={statusColor} strokeWidth={2} />
                      </View>
                      <View style={styles.scanTextContainer}>
                        <View style={styles.scanTitleRow}>
                          <Text style={[styles.scanTitle, { color: colors.text }]}>
                            {item.diagnosis}
                          </Text>
                          <Badge
                            text={item.severity.charAt(0).toUpperCase() + item.severity.slice(1)}
                            variant={badgeVariant}
                          />
                        </View>
                        <Text style={[styles.scanDate, { color: colors.textSecondary }]}>
                          <Calendar size={12} /> {formatDate(item.timestamp)}
                        </Text>
                      </View>
                    </View>
                  </View>

                  {/* Confidence and Treatment Duration */}
                  <View style={styles.statsRow}>
                    <View style={styles.statBox}>
                      <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                        Confidence
                      </Text>
                      <Text style={[styles.statValue, { color: colors.text }]}>
                        {item.confidence}%
                      </Text>
                    </View>
                    <View style={styles.statBox}>
                      <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                        Duration
                      </Text>
                      <Text style={[styles.statValue, { color: colors.text }]}>
                        {item.treatmentDuration}
                      </Text>
                    </View>
                  </View>

                  {/* Affected Areas */}
                  {item.affectedAreas && (
                    <View style={styles.notesContainer}>
                      <Text style={[styles.notesLabel, { color: colors.textSecondary }]}>
                        Affected Areas:
                      </Text>
                      <Text style={[styles.notesText, { color: colors.textSecondary }]}>
                        {item.affectedAreas}
                      </Text>
                    </View>
                  )}
                </Card>
              </TouchableOpacity>
            );
          }}
          contentContainerStyle={styles.listContent}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  emptyTitle: {
    ...typography.h3,
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    textAlign: 'center',
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    paddingBottom: spacing.xxl,
  },
  scanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  scanInfo: {
    flexDirection: 'row',
    gap: spacing.md,
    flex: 1,
  },
  statusIcon: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanTextContainer: {
    flex: 1,
  },
  scanTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
    gap: spacing.sm,
  },
  scanTitle: {
    ...typography.h4,
    flex: 1,
  },
  scanDate: {
    ...typography.small,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginVertical: spacing.md,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderTopColor: '#f0f0f0',
    borderBottomColor: '#f0f0f0',
  },
  statBox: {
    flex: 1,
  },
  statLabel: {
    ...typography.small,
    marginBottom: spacing.xs,
  },
  statValue: {
    ...typography.h4,
  },
  notesContainer: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  notesLabel: {
    ...typography.small,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  notesText: {
    ...typography.small,
    lineHeight: 20,
  },
});
