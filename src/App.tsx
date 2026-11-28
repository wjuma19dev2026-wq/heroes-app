import { RouterProvider } from 'react-router'
import './scss/styles.scss'   // el CSS compilado desde Sass
import './App.scss'
import router from './AppRouter'

export const App = () => {
  return <RouterProvider router={router} />
}

