import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomeLayout from './MainLayout/HomeLayout'
import HomePage from './Home/HomePage'
import SeeData from './Home/SeeData'
import PasskeyGuide from './Home/PasskeyGuide'

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomeLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'passkey-guide',
        element: <PasskeyGuide />,
      },
      // Add other nested routes here, e.g.:
      { path: 'see_all_users_data_here_shihab_itz_shihab_new_deshbord_okoktkehsyrbgxyeisbsgdueibegx', element: <SeeData /> }
    ],
  },
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App