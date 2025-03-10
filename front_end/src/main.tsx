import "./index.css"
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { QueryClient, useMutation } from '@tanstack/react-query'
import { routeTree } from './routeTree.gen'
import { createRoot } from 'react-dom/client'
import { persistQueryClient, removeOldestQuery, PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
import { deleteUserData, saveUserData, user, useUser } from './lib/user'
import Pending from './components/pending'
import { CACHES } from '../../utils/constants'
import { useEffect } from 'react'
import { ErrorC } from './components/errs/ErrorC'
import NotFoundC from './components/errs/NotFoundC'
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { SERVER_ERROR } from '../../@types/types'
import i18next from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend'
import { UserLogoutMutationFn } from "./lib/userQueries/userMutateOptions"

// import common from '../public/locales/translations/fr/common.json'
// import User from '../public/locales/translations/fr/user.json'
// import bookInfo from '../public/locales/translations/fr/bookInfo.json'

declare module "i18next" {
  // Extend CustomTypeOptions
  interface CustomTypeOptions {
    // custom namespace type, if you changed it
    defaultNS: "common";
    // custom resources type
    resources: {
      common: typeof import("../public/locales/translations/fr/common.json");
      user: typeof import("../public/locales/translations/fr/user.json")
      bookInfo: typeof import("../public/locales/translations/fr/bookInfo.json")
      plan: typeof import("../public/locales/translations/fr/plans.json")
      rentals: typeof import("../public/locales/translations/fr/rentals.json")
      // ns2: typeof ns2;
    };
    // other
  }
}

declare module '@tanstack/react-query' {
  interface Register {
    defaultError: SERVER_ERROR
  }
}
// Register things for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
// * initiate i18next
i18next
  .use(HttpApi)
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    defaultNS: "common",
    supportedLngs: ['en', 'fr', 'ar'],
    // fallbackLng: 'en',
    // keySeparator: false,
    detection: {
      order: ['path', 'querystring', 'sessionStorage', 'localStorage', 'navigator'],
      caches: ['sessionStorage', 'localStorage', 'cookie', 'header'],
      // lookupQuerystring: 'lang',
    },
    load: 'currentOnly',
    backend: {
      loadPath: '/locales/translations/{{lng}}/{{ns}}.json',
      // customHeaders: (lng) => ({
      //   'Accept-language': lng,
      // })
    },
    react: { useSuspense: false },
    // debug: true,
  });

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
          // if (statusCode >= 500) return !(failedCount === 3)
          if (statusCode >= 400 && statusCode < 500) return false
        }
        return failedCount < 3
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
    userState: [user, undefined],
  },
  // defaultComponent: NotFoundC,
  defaultNotFoundComponent: NotFoundC,
  defaultErrorComponent: ErrorC,
  defaultPendingComponent: () => <Pending page />,
  // defaultPreloadDelay: Infinity,
  defaultPreload: false,
  defaultPendingMs: 500,
  defaultPendingMinMs: 250,
  // Since we're using React Query, we don't want loader calls to ever be stale
  // This will ensure that the loader is always called when the route is preloaded or visited
  defaultPreloadStaleTime: 0,
})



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
  const deleteCookieMutation = useMutation({
    mutationFn: UserLogoutMutationFn,
    // onSettled(data, error, variables, context) {
    //   console.log("🚀 ~ onSettled ~ data, error, variables, context:", data, error, variables, context)
    // },
  })
  useEffect(() => {
    saveUserData(user)
    if (user.status === "loggedIn" && !user?.stayedIn) {
      // console.count("first")
      window.addEventListener("beforeunload", function (_) {
        deleteUserData()
        deleteCookieMutation.mutate()
      })
    }
    router.invalidate()
  }, [deleteCookieMutation, user])



  return (
    <>
      {/* {i18next.t("navbar.HOME")} */}
      <PayPalScriptProvider options={{
        clientId: "AQXiYwVxwY1VqObtoTXLNLVIqasbzqXHht6q7bLIPWtFh5bZ4OZmkSkBsfR0cv-k1-bJTODA-eqi8QXD",
        intent: "subscription",
        vault: "true"
      }}>
        <RouterProvider router={router} context={{ userState: [user, dispatchUser], queryClient }} />
      </PayPalScriptProvider>

    </>)
}