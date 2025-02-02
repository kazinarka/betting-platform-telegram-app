import type { JSX } from 'react';
import type { RouteProps } from 'react-router-dom';
import { AuthPage } from '@/pages/AuthPage';
import { CryptoPage } from '@/pages/CryptoPage';
import { FriendsPage } from '@/pages/FriendsPage';
import { GamePage } from '@/pages/GamePage';
import { HomePage } from '@/pages/HomePage';
import { WalletPage } from '@/pages/WalletPage';
import { ResultPage } from '@/pages/ResultPage';
import { NotificationsPage } from '@/pages/NotificationsPage';
import { withComingSoon } from '@/components/ComingSoon';
import { Routes } from './const';

type Route = RouteProps & {
  title?: string;
  icon?: JSX.Element;
}

/**
 * Generates a route URL based on the provided route type and optional identifier.
 *
 * @param {Routes} route - The type of route to generate.
 * @param {string} [id] - The identifier to replace in the route, required for `Routes.CRYPTO` and `Routes.RESULT`.
 *
 * @returns {string} The generated route URL.
 *
 * @example
 * getRoute(Routes.CRYPTO, '123'); // Returns '/crypto/123' (if Routes.CRYPTO is '/crypto/:id')
 * getRoute(Routes.RESULT, '456'); // Returns '/result/456' (if Routes.RESULT is '/result/:id')
 * getRoute(Routes.HOME);          // Returns '/home'
 */
export function getRoute(route: Routes.CRYPTO, id: string): string;
export function getRoute(route: Routes.RESULT, id: string): string;
export function getRoute(route: Routes): string;
export function getRoute(route: Routes, id?: string) {
  switch (route) {
    case Routes.CRYPTO: {
      return Routes.CRYPTO.replace(':id', id!);
    }

    case Routes.RESULT: {
      return Routes.RESULT.replace(':id', id!);
    }

    default: {
      return route;
    }
  }
}

export const routes: Route[] = [
  { path: Routes.AUTH, Component: AuthPage },
  { path: Routes.FRIENDS, Component: withComingSoon(FriendsPage), title: 'Friends Page' },
  { path: Routes.GAME, Component: GamePage, title: 'Game Page' },
  { path: Routes.CRYPTO, Component: CryptoPage, title: 'Game Page' },
  { path: Routes.HOME, Component: HomePage, title: 'Home Page' },
  { path: Routes.WALLET, Component: WalletPage, title: 'Wallet Page' },
  { path: Routes.RESULT, Component: ResultPage, title: 'Result Page' },
  { path: Routes.NOTIFICATIONS, Component: withComingSoon(NotificationsPage), title: 'Notifications Page' }
];

// export const routes: Route[] = [
//   { path: '/', Component: IndexPage },
//   { path: '/init-data', Component: InitDataPage, title: 'Init Data' },
//   { path: '/theme-params', Component: ThemeParamsPage, title: 'Theme Params' },
//   { path: '/launch-params', Component: LaunchParamsPage, title: 'Launch Params' },
//   {
//     path: '/ton-connect',
//     Component: TONConnectPage,
//     title: 'TON Connect',
//     icon: (
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         width="100%"
//         height="100%"
//         viewBox="0 0 56 56"
//         fill="none"
//       >
//         <path
//           d="M28 56C43.464 56 56 43.464 56 28C56 12.536 43.464 0 28 0C12.536 0 0 12.536 0 28C0 43.464 12.536 56 28 56Z"
//           fill="#0098EA"
//         />
//         <path
//           d="M37.5603 15.6277H18.4386C14.9228 15.6277 12.6944 19.4202 14.4632 22.4861L26.2644 42.9409C27.0345 44.2765 28.9644 44.2765 29.7345 42.9409L41.5381 22.4861C43.3045 19.4251 41.0761 15.6277 37.5627 15.6277H37.5603ZM26.2548 36.8068L23.6847 31.8327L17.4833 20.7414C17.0742 20.0315 17.5795 19.1218 18.4362 19.1218H26.2524V36.8092L26.2548 36.8068ZM38.5108 20.739L32.3118 31.8351L29.7417 36.8068V19.1194H37.5579C38.4146 19.1194 38.9199 20.0291 38.5108 20.739Z"
//           fill="white"
//         />
//       </svg>
//     ),
//   },
// ];
