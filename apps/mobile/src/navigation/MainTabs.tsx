import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from './types';
import { ScanCameraScreen } from '../screens/scan/ScanCameraScreen';
import { WorkoutPlanScreen } from '../screens/workout/WorkoutPlanScreen';
import { ProgressDashboardScreen } from '../screens/progress/ProgressDashboardScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabs(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={{
        // TODO: Add tab bar icons
        headerShown: true,
      }}
    >
      <Tab.Screen name="ScanTab" component={ScanCameraScreen} options={{ title: 'Scan' }} />
      <Tab.Screen
        name="WorkoutTab"
        component={WorkoutPlanScreen}
        options={{ title: 'Workout' }}
      />
      <Tab.Screen
        name="ProgressTab"
        component={ProgressDashboardScreen}
        options={{ title: 'Progress' }}
      />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}
