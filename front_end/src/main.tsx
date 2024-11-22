import { RouterProvider, createRouter } from '@tanstack/react-router'
import { QueryClient } from '@tanstack/react-query'
import { routeTree } from './routeTree.gen'
import { createRoot } from 'react-dom/client'
import { CACHES } from './utils/variables'
import { persistQueryClient, removeOldestQuery, PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
/* // * initiate react query and localStorage Persistor */
import "./index.css"
import { useUser } from './lib/user'
import i18next from 'i18next'
import HttpApi from 'i18next-http-backend'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector';


// * initiate i18next
i18next
  .use(HttpApi)
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    supportedLngs: ['en', 'fr', 'ar'],
    // fallbackLng: 'en',
    // keySeparator: false,
    detection: {
      order: ['path', 'querystring', 'sessionStorage', 'localStorage', 'navigator'],
      caches: ['sessionStorage', 'localStorage', 'cookie'],
      lookupQuerystring: 'lng',
    },
    load: 'currentOnly',
    backend: { loadPath: '/locales/translations/{{lng}}/{{ns}}.json' },
    react: { useSuspense: false },
    // debug: true,
  });

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnReconnect: false,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      staleTime: 1000,
      gcTime: CACHES.default,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      retry: (failedCount, err: any) => {
        console.log("🚀 ~ err:", err)
        const statusCode = err?.status as number
        if (statusCode) {
          if (statusCode >= 500) return !(failedCount === 4)
          if (statusCode >= 400) return false
        }
        return !(failedCount === 3)
      },
    },
  },
})

const StoragePersister = createAsyncStoragePersister({
  storage: window.sessionStorage,
  retry: removeOldestQuery,
  // serialize: (data) => compress(JSON.stringify(data)),
  // deserialize: (data) => JSON.parse(decompress(data)) as PersistedClient,
})
persistQueryClient({ queryClient, persister: StoragePersister })


// Set up a Router instance
const router = createRouter({
  routeTree,
  context: {
    queryClient,
    userState: [undefined, undefined],
    // dialogRef: null
  },
  // Wrap: ({ children }) => {
  //   return <
  //   // return <MyContext.Provider value={myContext}>{children}</MyContext>
  // },
  defaultPendingComponent: () => (
    <div>loading</div>
  ),
  // defaultOnCatch(error, errorInfo) {
  //   console.error("🚀 ~ defaultOnCatch ~ errorInfo:", errorInfo)
  //   console.error("🚀 ~ defaultOnCatch ~ error:", error)

  // },
  // defaultPreloadDelay: Infinity,
  defaultPreload: false,
  // Since we're using React Query, we don't want loader calls to ever be stale
  // This will ensure that the loader is always called when the route is preloaded or visited
  defaultPreloadStaleTime: 0,
})

// Register things for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const rootElement = document.getElementById('app')!

if (!rootElement.innerHTML) {
  const root = createRoot(rootElement)
  root.render(
    <PersistQueryClientProvider client={queryClient} persistOptions={{
      persister: StoragePersister,
      maxAge: CACHES.notChanging,
    }}>
      <App />
    </PersistQueryClientProvider>,
  )
}


function App() {
  const u = useUser();
  // const dialogRef = useRef<HTMLDialogElement>(null)

  // dialogRef.current?.innerHTML = <div>lkdsfj</div>

  return (
    <>
      <RouterProvider router={router} context={{ userState: u, queryClient }} />
      {/* <dialog
        ref={dialogRef}
      >
      </dialog> */}
    </>)
}