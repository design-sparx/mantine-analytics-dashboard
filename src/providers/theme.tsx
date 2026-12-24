'use client';

import { useMemo } from 'react';

import { MantineProvider, MantineTheme, useDirection } from '@mantine/core';
import { DatesProvider } from '@mantine/dates';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';

import { createDynamicTheme } from '@/theme';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { dir } = useDirection();

  const dynamicTheme: MantineTheme = useMemo(
    () =>
      createDynamicTheme({
        primaryColor: 'blue',
        borderRadius: 'sm',
        compact: false,
        direction: dir,
      }),
    [dir],
  );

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
