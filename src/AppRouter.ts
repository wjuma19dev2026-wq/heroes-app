import { createBrowserRouter, redirect } from 'react-router'
import { HeroLayout } from './hero/layouts/HeroLayout'

//  Pages
import { HeroesPage, HeroPage } from './hero/pages'
import SearchPage from './hero/pages/SearchPage'

const router = createBrowserRouter([
  {
    path: '/',
    loader: () => redirect('/heroes'),
  },
  {
    path: '/heroes',
    Component: HeroLayout,
    children: [
      {
        index: true,
        Component: HeroesPage,
      },
      {
        path: 'search',
        Component: SearchPage,
      },
      {
        path: ':heroId',
        Component: HeroPage,
      },
    ],
  },
])

export default router
