'use client';

import { useEffect } from 'react';

import { DirectionProvider, useDirection } from '@mantine/core';

import { SystemNotificationsProvider } from '@/contexts/system-notifications';
import { ThemeProvider } from '@/providers/theme';
import { DEFAULT_DIRECTION } from '@/theme';

export const Providers = ({ children }: { children: React.ReactNode }) => {
  const { dir } = useDirection();

  useEffect(() => {
    document.documentElement.dir = dir;
  }, [dir]);

  return (
    <DirectionProvider initialDirection={DEFAULT_DIRECTION}>
      <SystemNotificationsProvider>
        <ThemeProvider>{children}</ThemeProvider>
      </SystemNotificationsProvider>
    </DirectionProvider>
  );
};
