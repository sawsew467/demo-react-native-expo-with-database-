import React from 'react';
import { DatabaseProvider as WatermelonProvider } from '@nozbe/watermelondb/react';
import { database } from './index';

interface Props {
  children: React.ReactNode;
}

export default function DatabaseProvider({ children }: Props) {
  return <WatermelonProvider database={database}>{children}</WatermelonProvider>;
}
