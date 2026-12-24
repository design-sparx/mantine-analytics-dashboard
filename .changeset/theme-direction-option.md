---
'mantine-analytics-dashboard': minor
---

Add ltr/rtl direction option to theming. The theme now exposes a `direction` config (stored as `theme.other.dir`), wired into Mantine's `DirectionProvider` and the root `dir` attribute. RTL can be toggled at runtime via `useDirection().setDirection('rtl')`.
