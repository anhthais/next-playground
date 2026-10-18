'use client';

import { useContext } from 'react';

import { ThemeContext } from '@/components/theme/theme-provider';
import { Toaster } from '@/components/ui/sonner';

export function AppToaster() {
  const theme = useContext(ThemeContext);
  return <Toaster theme={theme?.resolvedAppearance ?? 'system'} />;
}
