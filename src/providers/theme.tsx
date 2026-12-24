import { useMemo } from 'react';

import { MantineProvider, MantineTheme } from '@mantine/core';
import { DatesProvider } from '@mantine/dates';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';

import { createDynamicTheme } from '@/theme';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const dynamicTheme: MantineTheme = useMemo(() => {
    return createDynamicTheme({
      primaryColor: 'blue',
      borderRadius: 'sm',
      compact: false,
      direction: 'ltr',
    });
  }, []);

  return (
    <MantineProvider theme={dynamicTheme} defaultColorScheme="auto">
      <DatesProvider
        settings={{
          firstDayOfWeek: 0,
          weekendDays: [0],
        }}
      >
        <Notifications
          position="bottom-right"
          zIndex={1000}
          pauseResetOnHover="notification"
        />
        <ModalsProvider>{children}</ModalsProvider>
      </DatesProvider>
    </MantineProvider>
  );
}
