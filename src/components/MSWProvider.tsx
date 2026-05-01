'use client';

import { type ReactNode, useEffect, useState } from 'react';

let initPromise: Promise<void> | undefined;

function getInitPromise(): Promise<void> {
  if (!initPromise) {
    initPromise =
      process.env.NODE_ENV === 'development'
        ? import('@/mocks/browser').then(({ worker }) =>
            worker.start({ onUnhandledRequest: 'bypass' }),
          )
        : Promise.resolve();
  }
  return initPromise;
}

export function MSWProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(process.env.NODE_ENV !== 'development');

  useEffect(() => {
    getInitPromise().then(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-gray-400">読み込み中...</p>
      </div>
    );
  }

  return <>{children}</>;
}
