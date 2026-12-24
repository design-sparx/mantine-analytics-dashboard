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
  const { dir } = useDirection();

  return (
    <html lang="en" dir={dir}>
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
      </head>
      <body>
        <DirectionProvider initialDirection={DEFAULT_DIRECTION}>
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
        </DirectionProvider>
      </body>
    </html>
  );
}
