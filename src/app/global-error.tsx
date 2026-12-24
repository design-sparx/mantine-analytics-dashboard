'use client';

import {
  ColorSchemeScript,
  DirectionProvider,
  MantineProvider,
  useDirection,
} from '@mantine/core';

import { DEFAULT_DIRECTION, createDynamicTheme } from '@/theme';

import ErrorPage from './error';

import '@mantine/core/styles.css';

// Replaces the root layout when the layout itself throws, so it renders its own
// <html> and <body>. Only MantineProvider is set up here: the app's Providers
// tree may be what crashed.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const initialDirection =
    typeof document !== 'undefined' && document.documentElement.dir === 'rtl'
      ? 'rtl'
      : DEFAULT_DIRECTION;

  return (
    <html lang="en" dir={initialDirection} suppressHydrationWarning>
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
      </head>
      <body>
        <DirectionProvider initialDirection={initialDirection}>
          <GlobalErrorContent error={error} reset={reset} />
        </DirectionProvider>
      </body>
    </html>
  );
}

function GlobalErrorContent({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { dir } = useDirection();

  return (
    <MantineProvider
      theme={createDynamicTheme({
        primaryColor: 'blue',
        borderRadius: 'sm',
        compact: false,
        direction: dir,
      })}
      defaultColorScheme="auto"
    >
      <ErrorPage error={error} reset={reset} />
    </MantineProvider>
  );
}
