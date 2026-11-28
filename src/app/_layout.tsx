import '@/tasks/sync-daily-steps-task';

import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import { ClientProvider } from '@/context/client-context';
import { DailyStepsProvider } from '@/context/daily-steps-context';
import { MacrosProvider } from '@/context/macros-context';
import { MeasurementsProvider } from '@/context/measurements-context';
import { ProgramsProvider } from '@/context/programs-context';
import { ProgressImagesProvider } from '@/context/progress-images-context';
import { RoutineProvider } from '@/context/routine-context';
import { ShoppingListProvider } from '@/context/shopping-list-context';
import { FilesAttachmentProvider } from '@/context/files-attachment-context';
import { MealProvider } from '@/context/meal-context';
import { SocialFeedProvider } from '@/context/social-feed-context';
import { SupplementsProvider } from '@/context/supplements-context';
import { TechnicalSpecificationsProvider } from '@/context/technical-specifications-context';
import { VideoLibraryProvider } from '@/context/video-library-context';
import { WeightsProvider } from '@/context/weights-context';
import { WellnessProvider } from '@/context/wellness-context';
import { WorkoutHistoryProvider } from '@/context/workout-history-context';
import { ThemePreferenceProvider, useThemePreference } from '@/hooks/theme-preference';
import { useSyncHomeWidgets } from '@/hooks/use-sync-home-widgets';
import { initReviewReminderNotifications } from '@/services/review-reminders';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { scheme } = useThemePreference();
  const isDark = scheme === 'dark';
  const palette = isDark ? Colors.dark : Colors.light;
  useSyncHomeWidgets();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  useEffect(() => initReviewReminderNotifications(), []);

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme : DefaultTheme).colors,
      background: palette.background,
      card: palette.card,
      text: palette.text,
      border: palette.border,
      primary: palette.primary,
    },
  };

  return (
    <ThemeProvider value={navTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: palette.background },
        }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="registro" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="onboarding" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="home" />
        <Stack.Screen name="sesion-entreno" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="anadir-registro" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="ficha-tecnica/[section]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="gestionar-progreso" />
        <Stack.Screen name="datos-personales" />
        <Stack.Screen name="historico-entreno" />
        <Stack.Screen name="historico-entreno-detalle" />
        <Stack.Screen name="historico-pasos" />
        <Stack.Screen name="revisiones" />
        <Stack.Screen name="videoteca" />
        <Stack.Screen name="videoteca-categoria" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="social" />
        <Stack.Screen name="resultados" />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemePreferenceProvider>
        <ClientProvider>
          <ProgramsProvider>
            <MeasurementsProvider>
              <WeightsProvider>
                <ProgressImagesProvider>
                <TechnicalSpecificationsProvider>
                <WellnessProvider>
                  <DailyStepsProvider>
                    <ShoppingListProvider>
                      <MacrosProvider>
                        <MealProvider>
                        <FilesAttachmentProvider>
                        <SupplementsProvider>
                          <VideoLibraryProvider>
                          <RoutineProvider>
                            <WorkoutHistoryProvider>
                              <SocialFeedProvider>
                                <RootNavigator />
                              </SocialFeedProvider>
                            </WorkoutHistoryProvider>
                          </RoutineProvider>
                          </VideoLibraryProvider>
                        </SupplementsProvider>
                        </FilesAttachmentProvider>
                        </MealProvider>
                      </MacrosProvider>
                    </ShoppingListProvider>
                  </DailyStepsProvider>
                </WellnessProvider>
                </TechnicalSpecificationsProvider>
                </ProgressImagesProvider>
              </WeightsProvider>
            </MeasurementsProvider>
          </ProgramsProvider>
        </ClientProvider>
      </ThemePreferenceProvider>
    </SafeAreaProvider>
  );
}
