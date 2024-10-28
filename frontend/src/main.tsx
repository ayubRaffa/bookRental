/* eslint-disable @typescript-eslint/no-explicit-any */
// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { compress, decompress } from 'lz-string';
import './index.css'
import App from './App.tsx'
import { QueryClient } from '@tanstack/react-query'
import { CACHES } from './utils/variables.ts'
// import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
import { PersistQueryClientProvider, type PersistedClient } from '@tanstack/react-query-persist-client'
import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend'
import { Suspense } from 'react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnReconnect: false,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      staleTime: Infinity,
      gcTime: CACHES.default,
      retry: (failedCount, err: any) => {
        const statusCode = err?.response?.status
        if (statusCode) {
          if (statusCode >= 500) return !(failedCount === 4)
          if (statusCode >= 400) return false
        }
        return !(failedCount === 3)
      },
    },
  },
})

// * initiate i18next
i18next
  .use(HttpApi)
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    supportedLngs: ['en', 'fr', 'ar'],
    fallbackLng: 'en',
    // keySeparator: false,
    detection: {
      order: ['path', 'querystring', 'sessionStorage', 'localStorage', 'navigator'],
      caches: ['sessionStorage', 'localStorage', 'cookie'],
      lookupQuerystring: 'lng',
    },
    load: 'currentOnly',
    backend: { loadPath: '/locales/translations/{{lng}}/{{ns}}.json' },
    react: { useSuspense: false },
    debug: true,
  });

const asyncStoragePersister = createAsyncStoragePersister({
  storage: window.sessionStorage,
  /** How to serialize the data to storage */
  serialize: (data) => compress(JSON.stringify(data)),
  deserialize: (data) => JSON.parse(decompress(data)) as PersistedClient,
})

function Fallback() { return <div className="bg-bgDark h-screen flex justify-center pt-28 md:pt-20" /> }


createRoot(document.getElementById('root')!).render(
  <PersistQueryClientProvider
    client={queryClient}
    persistOptions={{ persister: asyncStoragePersister }}
  >
    <Suspense fallback={<Fallback />}>
      <App />
    </Suspense>
  </PersistQueryClientProvider>
)
