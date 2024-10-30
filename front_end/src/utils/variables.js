export const APP_INFO = {
    name: 'Gaming X Dragon',
    domain: 'gamingxdragon',
    protocol: 'https://',
    extension: '.com',
    email: 'raffa4991@gmail.com',
    designer: {
        name: 'raffa',
        email: 'raffa4991games@gmail.com',
    },
    slogan: 'Gaming For All',
    version: '8.7',
};
export const PATHS = {
    search: {
        i: 'search',
        query: 'query',
        favorites: 'favorites',
        similors: 'similors',
        filters: 'filters',
        params: { search: 'q', sort: 's' },
    },
    user: {
        i: 'user',
        signUp: 'sign_up',
        signIn: 'sign_in',
        emailVerify: 'email_verification',
        passwordReset: 'password_reset',
    },
    deals: {
        i: 'deals',
        gameDeals: 'game',
        TopDeals: 'top_deals',
    },
    gameDetails: 'game_details',
    urls: 'links',
    gameRequests: 'request_game',
    articles: {
        i: 'articles',
        privacyPolicy: 'privacy_policy',
        termsConditions: 'terms_and_conditions',
        contactUs: 'contact_us',
        aboutUs: 'about_us',
    },
};
export const CACHES = {
    default: 1000 * 60 * 60 * 12,
    lessChanging: 1000 * 60 * 60 * 24,
    notChanging: 1000 * 60 * 60 * 24 * 4,
    garbage: 1000 * 60,
    staleTime: 1000 * 60 * 60 * 6, // 6 h
};
export const LANGUAGES = [
    {
        code: 'en',
        name: 'English',
        country_code: 'en_US',
        orientation: 'ltr',
    },
    {
        code: 'fr',
        name: 'Français',
        orientation: 'ltr',
        country_code: 'fr_FR',
    },
    {
        code: 'ar',
        name: 'العربية',
        orientation: 'rtl',
        country_code: 'ar_AE',
    },
];
export const TOKEN_EXPIRATION_TIME = '30';
// type r = (typeof PATHS)[keyof typeof PATHS]
// export { appEmail, appName, appDomain, extension, appOwnerName, protocol, appDesignerEmail, appDesignerName }
