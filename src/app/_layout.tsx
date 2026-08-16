import { ThemeProvider } from 'expo-router';
import { TabList, TabSlot, TabTrigger, Tabs } from 'expo-router/ui';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { TabButton } from '@/components/tab-button';
import { Colors } from '@/constants/theme';
import { setupNotifications } from '@/lib/notifications';
import { ProfileProvider } from '@/state/store';
import { TrackerProvider, useTracker } from '@/state/tracker';

SplashScreen.preventAutoHideAsync().catch(() => {});

const MicroQuestTheme = {
  dark: true,
  colors: {
    primary: Colors.gold,
    background: Colors.bg,
    card: Colors.surface,
    text: Colors.text,
    border: Colors.border,
    notification: Colors.gold,
  },
  fonts: {
    regular: { fontFamily: 'System', fontWeight: '400' as const },
    medium: { fontFamily: 'System', fontWeight: '500' as const },
    bold: { fontFamily: 'System', fontWeight: '700' as const },
    heavy: { fontFamily: 'System', fontWeight: '900' as const },
  },
};

function AppTabs() {
  const insets = useSafeAreaInsets();
  const { overdueCount } = useTracker();

  // TabSlot's ScreenContainer defaults to flexShrink:0, so it grows to fit its
  // content and pushes/clips everything instead of letting screens scroll.
  // Overriding it lets the slot shrink to the space left by the tab bar.
  return (
    <Tabs>
      <View style={styles.slot}>
        <TabSlot style={styles.slotContainer} />
      </View>
      <TabList style={[styles.tabList, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        <TabTrigger name="spin" href="/" asChild>
          <TabButton icon="🎲" label="Spin" />
        </TabTrigger>
        <TabTrigger name="tracker" href="/tracker" asChild>
          <TabButton icon="✅" label="Tracker" badge={overdueCount} />
        </TabTrigger>
        <TabTrigger name="profile" href="/profile" asChild>
          <TabButton icon="🧬" label="Profile" />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

export default function RootLayout() {
  useEffect(() => {
    setupNotifications().catch(() => {});
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <SafeAreaProvider>
      <ThemeProvider value={MicroQuestTheme}>
        <ProfileProvider>
          <TrackerProvider>
            <StatusBar style="light" />
            <View style={styles.root}>
              <AppTabs />
            </View>
          </TrackerProvider>
        </ProfileProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.bg,
    overflow: 'hidden',
  },
  slot: {
    flex: 1,
    minHeight: 0,
    overflow: 'hidden',
  },
  slotContainer: {
    flexShrink: 1,
    minHeight: 0,
  },
  tabList: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 6,
    paddingHorizontal: 8,
  },
});
