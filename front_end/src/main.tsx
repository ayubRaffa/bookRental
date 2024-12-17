import { ErrorComponent, Link, RouterProvider, createRouter, useRouter } from '@tanstack/react-router'
import { QueryClient } from '@tanstack/react-query'
import { routeTree } from './routeTree.gen'
import { createRoot } from 'react-dom/client'
import { persistQueryClient, removeOldestQuery, PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
/* // * initiate react query and localStorage Persistor */
import "./index.css"
import { user, useUser } from './lib/user'
import Pending from './components/pending'
import { CACHES } from '../../utils/constants'
import { useEffect } from 'react'
import { ErrorC } from './components/errs/ErrorC'
import { RxReset } from "react-icons/rx";
import { BiHome } from 'react-icons/bi'

// * initiate i18next
// i18next
//   .use(HttpApi)
//   .use(initReactI18next)
//   .use(LanguageDetector)
//   .init({
//     supportedLngs: ['en', 'fr', 'ar'],
//     // fallbackLng: 'en',
//     // keySeparator: false,
//     detection: {
//       order: ['path', 'querystring', 'sessionStorage', 'localStorage', 'navigator'],
//       caches: ['sessionStorage', 'localStorage', 'cookie'],
//       lookupQuerystring: 'lng',
//     },
//     load: 'currentOnly',
//     backend: { loadPath: '/locales/translations/{{lng}}/{{ns}}.json' },
//     react: { useSuspense: false },
//     // debug: true,
//   });

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnReconnect: false,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      staleTime: Infinity,
      gcTime: CACHES.default,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      retry: (failedCount, err: any) => {
        const statusCode = err?.status as number
        if (statusCode) {
          if (statusCode >= 500) return !(failedCount === 3)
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
  },
  defaultNotFoundComponent() {
    return (
      <div className={"mx-auto"}>
        <div className={"flex gap-2 items-stretch py-8"}>
          <em className={"err text-xl"}>
            404
          </em>
          <div className="border-l bg-destructive"></div>
          <div className={"flex flex-col gap-2 items-stretch "}>
            <strong className={"err text-xl"}>
              this page page does not exist
            </strong>
            <div className={"flex gap-2 justify-between items-center"}>
              <div className={"flex gap-2 items-center"}>
                <RxReset />
                <Link to=".." className={"underline"}>
                  <span>go back</span>
                </Link>
              </div>
              <div className={"flex gap-2 items-center"}>
                <BiHome />
                <Link to="/" className={" underline"}>
                  <span>Start Over</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div >
    )
  },
  defaultErrorComponent({ error }) {
    return (
      <ErrorC error={error} />
    )
  },
  defaultPendingComponent() {
    return (
      <Pending page />
    )
  },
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
  const [user, dispatchUser] = useUser();
  useEffect(() => {
    if (user)
      router.invalidate()
  }, [user])
  return (
    <>
      <RouterProvider router={router} context={{ userState: [user, dispatchUser], queryClient }} />
      {/* <dialog
        ref={dialogRef}
      >
      </dialog> */}
    </>)
}