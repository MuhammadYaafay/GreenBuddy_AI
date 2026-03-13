import React, { useState, useCallback, useRef } from 'react';
import { View, StyleSheet, Platform, Animated } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { Home, Leaf, Camera, Bell, User } from 'lucide-react-native';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';

import { HomeScreen } from '@/src/features/home/screens/HomeScreen';
import { MyPlantsScreen } from '@/src/features/plants/screens/MyPlantsScreen';
import { usePlantsStore } from '@/src/stores/plantsStore';
import { PlantDetailsScreen } from '@/src/features/plants/screens/PlantDetailsScreen';
import { AddPlantScreen } from '@/src/features/plants/screens/AddPlantScreen';
import { ViewAnalyticsScreen } from '@/src/features/plants/screens/ViewAnalyticsScreen';
import { PlantScanHistoryScreen } from '@/src/features/plants/screens/PlantScanHistoryScreen';
import { CameraScanScreen } from '@/src/features/scan/screens/CameraScanScreen';
import { ProcessingScanScreen } from '@/src/features/scan/screens/ProcessingScanScreen';
import { ScanResultsScreen } from '@/src/features/scan/screens/ScanResultsScreen';
import { ScanErrorScreen } from '@/src/features/scan/screens/ScanErrorScreen';
import { ExplainableDiagnosisScreen } from '@/src/features/scan/screens/ExplainableDiagnosisScreen';
import { PlantSelectForScanScreen } from '@/src/features/scan/screens/PlantSelectForScanScreen';
import type { Plant } from '@/src/features/plants/data/plants.mock';
import { AlertsScreen } from '@/src/features/alerts/screens/AlertsScreen';
import { ProfileSettingsScreen } from '@/src/features/profile/screens/ProfileSettingsScreen';
import { UserProfileScreen } from '@/src/features/profile/screens/UserProfileScreen';
import { EditProfileScreen } from '@/src/features/profile/screens/EditProfileScreen';
import { ChatAssistantScreen } from '@/src/features/assistant/screens/ChatAssistantScreen';
import { PlantSelectForChatScreen } from '@/src/features/assistant/screens/PlantSelectForChatScreen';
import { PlantSelectForAnalyticsScreen } from '@/src/features/plants/screens/PlantSelectForAnalyticsScreen';
import { RecommendationsScreen } from '@/src/features/care/screens/RecommendationsScreen';
import { CareScheduleScreen } from '@/src/features/care/screens/CareScheduleScreen';

const Tab = createBottomTabNavigator();

function HomeStack({ resetKey }: { resetKey: number }) {
  const [currentScreen, setCurrentScreen] = useState<
    'home' | 'plantDetails' | 'scan' | 'scanProcessing' | 'plantSelectChat' | 'chat' | 'schedule' | 'analytics' | 'plantSelectAnalytics' | 'history' | 'scanResults' | 'add' | 'treatment'
  >('home');
  const [selectedPlantId, setSelectedPlantId] = useState('');
  const [selectedChatPlant, setSelectedChatPlant] = useState<Plant | null>(null);
  const [chatOrigin, setChatOrigin] = useState<'list' | 'details'>('list');
  const [analyticsOrigin, setAnalyticsOrigin] = useState<'list' | 'details'>('list');
  const [selectedScanId, setSelectedScanId] = useState('');
  const plants = usePlantsStore((state) => state.plants);
  const navigation = useNavigation();

  // Reset to home when resetKey changes (tab pressed while already on Home tab)
  React.useEffect(() => {
    if (resetKey > 0) {
      setCurrentScreen('home');
    }
  }, [resetKey]);

  if (currentScreen === 'plantDetails') {
    return (
      <PlantDetailsScreen
        plantId={selectedPlantId}
        onBack={() => setCurrentScreen('home')}
        onScan={() => setCurrentScreen('scan')}
        onChat={() => {
          const plant = plants.find((p: Plant) => p.id === selectedPlantId);
          if (plant) setSelectedChatPlant(plant);
          setChatOrigin('details');
          setCurrentScreen('chat');
        }}
        onAnalytics={() => {
          setAnalyticsOrigin('details');
          setCurrentScreen('analytics');
        }}
        onViewScanHistory={() => setCurrentScreen('history')}
      />
    );
  }

  if (currentScreen === 'analytics') {
    return (
      <ViewAnalyticsScreen
        plantId={selectedPlantId}
        onBack={() => {
          if (analyticsOrigin === 'details') {
            setCurrentScreen('plantDetails');
          } else {
            setCurrentScreen('plantSelectAnalytics');
          }
        }}
      />
    );
  }

  if (currentScreen === 'plantSelectAnalytics') {
    return (
      <PlantSelectForAnalyticsScreen
        onSelectPlant={(plant) => {
          setSelectedPlantId(plant.id);
          setAnalyticsOrigin('list');
          setCurrentScreen('analytics');
        }}
        onBack={() => setCurrentScreen('home')}
      />
    );
  }

  if (currentScreen === 'history') {
    return (
      <PlantScanHistoryScreen
        plantId={selectedPlantId}
        onBack={() => setCurrentScreen('plantDetails')}
        onSelectScan={(scanId) => {
          setSelectedScanId(scanId);
          setCurrentScreen('scanResults');
        }}
      />
    );
  }

  if (currentScreen === 'scanResults') {
    return (
      <ScanResultsScreen
        scanId={selectedScanId}
        onBack={() => setCurrentScreen('history')}
        onViewTreatment={() => setCurrentScreen('treatment')}
        onAskAI={() => {
          const plant = plants.find((p: Plant) => p.id === selectedPlantId);
          if (plant) setSelectedChatPlant(plant);
          setChatOrigin('details');
          setCurrentScreen('chat');
        }}
      />
    );
  }

  if (currentScreen === 'treatment') {
    return (
      <RecommendationsScreen
        onBack={() => setCurrentScreen('scanResults')}
        onAddToSchedule={() => setCurrentScreen('schedule')}
      />
    );
  }

  if (currentScreen === 'scan') {
    return (
      <CameraScanScreen
        onCapture={() => setCurrentScreen('scanProcessing')}
        onUpload={() => setCurrentScreen('scanProcessing')}
        onBack={() => setCurrentScreen('plantDetails')}
        onSelectScan={() => setCurrentScreen('history')}
      />
    );
  }

  if (currentScreen === 'scanProcessing') {
    return (
      <ProcessingScanScreen
        onComplete={() => {
          setSelectedScanId('1'); // Mock ID for the new scan
          setCurrentScreen('scanResults');
        }}
        onCancel={() => setCurrentScreen('scan')}
      />
    );
  }

  if (currentScreen === 'plantSelectChat') {
    return (
      <PlantSelectForChatScreen
        onSelectPlant={(plant) => {
          setSelectedChatPlant(plant);
          setChatOrigin('list');
          setCurrentScreen('chat');
        }}
        onBack={() => setCurrentScreen('home')}
      />
    );
  }

  if (currentScreen === 'chat') {
    return (
      <ChatAssistantScreen
        onBack={() => {
          if (chatOrigin === 'details') {
            setCurrentScreen('plantDetails');
          } else {
            setCurrentScreen('plantSelectChat');
          }
        }}
        selectedPlant={selectedChatPlant ?? undefined}
      />
    );
  }

  if (currentScreen === 'schedule') {
    return <CareScheduleScreen onBack={() => setCurrentScreen('home')} />;
  }

  if (currentScreen === 'add') {
    return (
      <AddPlantScreen
        onSuccess={() => setCurrentScreen('home')}
        onCancel={() => setCurrentScreen('home')}
      />
    );
  }

  return (
    <HomeScreen
      onViewInsights={() => setCurrentScreen('plantSelectAnalytics')}
      onAskAI={() => {
        setChatOrigin('list');
        setCurrentScreen('plantSelectChat');
      }}
      onViewAlerts={() => {
        (navigation as any).navigate('AlertsTab');
      }}
      onSelectPlant={(id) => {
        setSelectedPlantId(id);
        setCurrentScreen('plantDetails');
      }}
      onAddPlant={() => setCurrentScreen('add')}
      onViewSchedule={() => setCurrentScreen('schedule')}
      onViewAllPlants={() => {
        (navigation as any).navigate('PlantsTab');
      }}
    />
  );
}

function PlantsStack({ resetKey }: { resetKey: number }) {
  const [currentScreen, setCurrentScreen] = useState<'list' | 'details' | 'add' | 'analytics' | 'history' | 'scanResults' | 'chat' | 'treatment' | 'scan' | 'scanProcessing'>('list');
  const [selectedPlantId, setSelectedPlantId] = useState('');
  const [selectedScanId, setSelectedScanId] = useState('');
  const [selectedChatPlant, setSelectedChatPlant] = useState<Plant | null>(null);
  const [chatOrigin, setChatOrigin] = useState<'list' | 'details'>('list');
  const [analyticsOrigin, setAnalyticsOrigin] = useState<'list' | 'details'>('list');
  const plants = usePlantsStore((state) => state.plants);
  const navigation = useNavigation();

  React.useEffect(() => {
    if (resetKey > 0) {
      setCurrentScreen('list');
    }
  }, [resetKey]);

  if (currentScreen === 'details') {
    return (
      <PlantDetailsScreen
        plantId={selectedPlantId}
        onBack={() => setCurrentScreen('list')}
        onScan={() => setCurrentScreen('scan')} 
        onChat={() => {
          const plant = plants.find((p: Plant) => p.id === selectedPlantId);
          if (plant) setSelectedChatPlant(plant);
          setChatOrigin('details');
          setCurrentScreen('chat');
        }}
        onViewScanHistory={() => setCurrentScreen('history')}
        onAnalytics={() => {
          setAnalyticsOrigin('details');
          setCurrentScreen('analytics');
        }}
      />
    );
  }

  if (currentScreen === 'chat') {
    return (
      <ChatAssistantScreen
        onBack={() => setCurrentScreen('details')}
        selectedPlant={selectedChatPlant ?? undefined}
      />
    );
  }

  if (currentScreen === 'analytics') {
    return (
      <ViewAnalyticsScreen
        plantId={selectedPlantId}
        onBack={() => setCurrentScreen('details')}
      />
    );
  }

  if (currentScreen === 'history') {
    return (
      <PlantScanHistoryScreen
        plantId={selectedPlantId}
        onBack={() => setCurrentScreen('details')}
        onSelectScan={(scanId) => {
          setSelectedScanId(scanId);
          setCurrentScreen('scanResults');
        }}
      />
    );
  }

  if (currentScreen === 'scanResults') {
    return (
      <ScanResultsScreen
        scanId={selectedScanId}
        onBack={() => setCurrentScreen('history')}
        onViewTreatment={() => setCurrentScreen('treatment')}
        onAskAI={() => {
          const plant = plants.find((p: Plant) => p.id === selectedPlantId);
          if (plant) setSelectedChatPlant(plant);
          setChatOrigin('details');
          setCurrentScreen('chat');
        }}
      />
    );
  }

  if (currentScreen === 'treatment') {
    return (
      <RecommendationsScreen
        onBack={() => setCurrentScreen('scanResults')}
        onAddToSchedule={() => {
          (navigation as any).navigate('ScheduleTab');
        }}
      />
    );
  }

  if (currentScreen === 'scan') {
    return (
      <CameraScanScreen
        onCapture={() => setCurrentScreen('scanProcessing')}
        onUpload={() => setCurrentScreen('scanProcessing')}
        onBack={() => setCurrentScreen('details')}
        onSelectScan={() => setCurrentScreen('history')}
      />
    );
  }

  if (currentScreen === 'scanProcessing') {
    return (
      <ProcessingScanScreen
        onComplete={() => {
          setSelectedScanId('1');
          setCurrentScreen('scanResults');
        }}
        onCancel={() => setCurrentScreen('scan')}
      />
    );
  }

  if (currentScreen === 'add') {
    return (
      <AddPlantScreen
        onSuccess={() => setCurrentScreen('list')}
        onCancel={() => setCurrentScreen('list')}
      />
    );
  }

  return (
    <MyPlantsScreen
      onBack={() => {}}
      onAddPlant={() => setCurrentScreen('add')}
      onSelectPlant={(id) => {
        setSelectedPlantId(id);
        setCurrentScreen('details');
      }}
    />
  );
}

function ScanStack({ resetKey }: { resetKey: number }) {
  const [currentScreen, setCurrentScreen] = useState<
    'selectPlant' | 'camera' | 'processing' | 'results' | 'error' | 'explain' | 'recommendations' | 'chat'
  >('selectPlant');
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [selectedScanId, setSelectedScanId] = useState('');
  const navigation = useNavigation();

  React.useEffect(() => {
    if (resetKey > 0) {
      setCurrentScreen('selectPlant');
      setSelectedPlant(null);
    }
  }, [resetKey]);

  if (currentScreen === 'camera') {
    return (
      <CameraScanScreen
        selectedPlant={selectedPlant ?? undefined}
        onCapture={() => setCurrentScreen('processing')}
        onUpload={() => setCurrentScreen('processing')}
        onBack={() => setCurrentScreen('selectPlant')}
        onSelectScan={(scanId) => {
          setSelectedScanId(scanId);
          setCurrentScreen('results');
        }}
      />
    );
  }

  if (currentScreen === 'processing') {
    return (
      <ProcessingScanScreen
        onComplete={() => {
          setCurrentScreen('results');
          setSelectedScanId('1');
        }}
        onCancel={() => setCurrentScreen('camera')}
      />
    );
  }

  if (currentScreen === 'results') {
    return (
      <ScanResultsScreen
        scanId={selectedScanId}
        onBack={() => setCurrentScreen('camera')}
        onViewTreatment={() => setCurrentScreen('recommendations')}
        onAskAI={() => setCurrentScreen('chat')}
      />
    );
  }

  if (currentScreen === 'recommendations') {
    return (
      <RecommendationsScreen
        onBack={() => setCurrentScreen('results')}
        onAddToSchedule={() => (navigation as any).navigate('ScheduleTab')}
      />
    );
  }

  if (currentScreen === 'explain') {
    return (
      <ExplainableDiagnosisScreen onBack={() => setCurrentScreen('results')} />
    );
  }

  if (currentScreen === 'chat') {
    return (
      <ChatAssistantScreen
        onBack={() => setCurrentScreen('results')}
        selectedPlant={selectedPlant ?? undefined}
      />
    );
  }

  if (currentScreen === 'error') {
    return (
      <ScanErrorScreen
        onRetry={() => setCurrentScreen('camera')}
        onBack={() => setCurrentScreen('selectPlant')}
      />
    );
  }

  // Default: plant selection screen
  return (
    <PlantSelectForScanScreen
      onSelectPlant={(plant) => {
        setSelectedPlant(plant);
        setCurrentScreen('camera');
      }}
    />
  );
}

function AlertsStack() {
  return <AlertsScreen onBack={() => {}} />;
}

function ProfileStack({ onLogout, resetKey }: { onLogout: () => void; resetKey: number }) {
  const [currentScreen, setCurrentScreen] = useState<'settings' | 'profile' | 'edit'>('settings');

  React.useEffect(() => {
    if (resetKey > 0) {
      setCurrentScreen('settings');
    }
  }, [resetKey]);

  if (currentScreen === 'profile') {
    return (
      <UserProfileScreen
        onBack={() => setCurrentScreen('settings')}
        onLogout={onLogout}
        onEditProfile={() => setCurrentScreen('edit')}
      />
    );
  }

  if (currentScreen === 'edit') {
    return (
      <EditProfileScreen
        onBack={() => setCurrentScreen('settings')}
        onSave={() => setCurrentScreen('settings')}
      />
    );
  }

  return (
    <ProfileSettingsScreen
      onBack={() => {}}
      onLogout={onLogout}
      onViewProfile={() => setCurrentScreen('profile')}
      onEditProfile={() => setCurrentScreen('edit')}
    />
  );
}

function TabIcon({ Icon, color, focused }: { Icon: any; color: string; focused: boolean }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const translateYAnim = useRef(new Animated.Value(0)).current;
  const backgroundOpacityAnim = useRef(new Animated.Value(0)).current;
  const { colors } = useTheme();

  React.useEffect(() => {
    if (focused) {
      Animated.parallel([
        Animated.sequence([
          Animated.timing(scaleAnim, { 
            toValue: 1.2, 
            duration: 150, 
            useNativeDriver: true 
          }),
          Animated.spring(scaleAnim, { 
            toValue: 1, 
            friction: 3, 
            tension: 40,
            useNativeDriver: true 
          }),
        ]),
        Animated.sequence([
          Animated.timing(translateYAnim, { 
            toValue: -3, 
            duration: 150, 
            useNativeDriver: true 
          }),
          Animated.spring(translateYAnim, { 
            toValue: 0, 
            friction: 3, 
            tension: 40,
            useNativeDriver: true 
          }),
        ]),
        Animated.timing(backgroundOpacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.timing(backgroundOpacityAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [focused]);

  return (
    <View style={styles.iconContainer}>
      <Animated.View
        style={[
          styles.hoverBackground,
          {
            backgroundColor: color,
            opacity: backgroundOpacityAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.12],
            }),
          },
        ]}
      />
      <Animated.View 
        style={{ 
          transform: [
            { scale: scaleAnim },
            { translateY: translateYAnim }
          ] 
        }}
      >
        <Icon size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
        {focused && (
          <Animated.View 
            style={[
              styles.activeIndicator,
              { backgroundColor: color }
            ]} 
          />
        )}
      </Animated.View>
    </View>
  );
}

function ScanTabIcon({ color, focused }: { color: string; focused: boolean }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const translateYAnim = useRef(new Animated.Value(0)).current;
  const backgroundOpacityAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (focused) {
      Animated.parallel([
        Animated.sequence([
          Animated.timing(scaleAnim, { 
            toValue: 1.2, 
            duration: 150, 
            useNativeDriver: true 
          }),
          Animated.spring(scaleAnim, { 
            toValue: 1, 
            friction: 3, 
            tension: 40,
            useNativeDriver: true 
          }),
        ]),
        Animated.sequence([
          Animated.timing(translateYAnim, { 
            toValue: -3, 
            duration: 150, 
            useNativeDriver: true 
          }),
          Animated.spring(translateYAnim, { 
            toValue: 0, 
            friction: 3, 
            tension: 40,
            useNativeDriver: true 
          }),
        ]),
        Animated.timing(backgroundOpacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.timing(backgroundOpacityAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [focused]);

  return (
    <View style={styles.iconContainer}>
      <Animated.View
        style={[
          styles.hoverBackground,
          {
            backgroundColor: color,
            opacity: backgroundOpacityAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.12],
            }),
          },
        ]}
      />
      <Animated.View 
        style={{ 
          transform: [
            { scale: scaleAnim },
            { translateY: translateYAnim }
          ] 
        }}
      >
        <Camera size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
        {focused && (
          <Animated.View 
            style={[
              styles.activeIndicator,
              { backgroundColor: color }
            ]} 
          />
        )}
      </Animated.View>
    </View>
  );
}

interface BottomTabsProps {
  onLogout?: () => void;
}

export function BottomTabs({ onLogout = () => {} }: BottomTabsProps) {
  const { colors, shadows } = useTheme();
  const [homeResetKey, setHomeResetKey] = useState(0);
  const [plantsResetKey, setPlantsResetKey] = useState(0);
  const [scanResetKey, setScanResetKey] = useState(0);
  const [profileResetKey, setProfileResetKey] = useState(0);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.tabBarActive,
        tabBarInactiveTintColor: colors.tabBarInactive,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopWidth: 0,
          paddingBottom: Platform.OS === 'ios' ? spacing.lg : spacing.sm,
          paddingTop: spacing.sm,
          height: Platform.OS === 'ios' ? 88 : 64,
          elevation: 20,
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
        },
        tabBarLabelStyle: {
          fontFamily: 'Inter_600SemiBold',
          fontSize: 11,
          letterSpacing: 0.3,
          marginTop: 2,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon Icon={Home} color={color} focused={focused} />
          ),
        }}
        listeners={{
          tabPress: (e) => {
            setHomeResetKey((k) => k + 1);
          },
        }}
      >
        {() => <HomeStack resetKey={homeResetKey} />}
      </Tab.Screen>
      <Tab.Screen
        name="PlantsTab"
        options={{
          title: 'Plants',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon Icon={Leaf} color={color} focused={focused} />
          ),
        }}
        listeners={{
          tabPress: () => {
            setPlantsResetKey((k) => k + 1);
          },
        }}
      >
        {() => <PlantsStack resetKey={plantsResetKey} />}
      </Tab.Screen>
      <Tab.Screen
        name="ScanTab"
        options={{
          title: 'Scan',
          tabBarIcon: ({ color, focused }) => (
            <ScanTabIcon color={color} focused={focused} />
          ),
        }}
        listeners={{
          tabPress: () => {
            setScanResetKey((k) => k + 1);
          },
        }}
      >
        {() => <ScanStack resetKey={scanResetKey} />}
      </Tab.Screen>
      <Tab.Screen
        name="AlertsTab"
        component={AlertsStack}
        options={{
          title: 'Alerts',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon Icon={Bell} color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon Icon={User} color={color} focused={focused} />
          ),
        }}
        listeners={{
          tabPress: () => {
            setProfileResetKey((k) => k + 1);
          },
        }}
      >
        {() => <ProfileStack onLogout={onLogout} resetKey={profileResetKey} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    width: 56,
    height: 40,
  },
  hoverBackground: {
    position: 'absolute',
    width: 56,
    height: 40,
    borderRadius: 16,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -8,
    width: 4,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
  },
});
