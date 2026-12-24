'use client';

import { useEffect } from 'react';
import type { ReactNode } from 'react';

import { DirectionProvider, useDirection } from '@mantine/core';

import { SystemNotificationsProvider } from '@/contexts/system-notifications';
import { ThemeProvider } from '@/providers/theme';
import { DEFAULT_DIRECTION } from '@/theme';

function SyncDocumentDirection() {
  const { dir } = useDirection();

  useEffect(() => {
    document.documentElement.dir = dir;
  }, [dir]);

  return null;
}

export const Providers = ({ children }: { children: ReactNode }) => {
  return (
    <DirectionProvider initialDirection={DEFAULT_DIRECTION}>
      <SyncDocumentDirection />
      <SystemNotificationsProvider>
        <ThemeProvider>{children}</ThemeProvider>
      </SystemNotificationsProvider>
    </DirectionProvider>
  );
};
