import { RouterProvider, createRouter } from '@tanstack/react-router'
import { QueryClient } from '@tanstack/react-query'
import { routeTree } from './routeTree.gen'
import { createRoot } from 'react-dom/client'
import { CACHES } from './utils/variables'
import { PersistedClient, persistQueryClient, removeOldestQuery, PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
/* // * initiate react query and localStorage Persistor */
import { compress, decompress } from 'lz-string'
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

const StoragePersister = createAsyncStoragePersister({
  storage: window.sessionStorage,
  retry: removeOldestQuery,
  serialize: (data) => compress(JSON.stringify(data)),
  deserialize: (data) => JSON.parse(decompress(data)) as PersistedClient,
})
persistQueryClient({ queryClient, persister: StoragePersister, maxAge: Infinity })


// Set up a Router instance
const router = createRouter({
  routeTree,
  context: {
    queryClient,
  },
  defaultPreload: 'intent',
  // Since we're using React Query, we don't want loader calls to ever be stale
  // This will ensure that the loader is always called when the route is preloaded or visited
  defaultPreloadStaleTime: 0,
})

// Register things for typesafety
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
      <RouterProvider router={router} />
    </PersistQueryClientProvider>,
  )
}
