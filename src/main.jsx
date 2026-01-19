import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import React from 'react'
import Menu from './Pages/Menu.jsx'
import Admin from './Pages/Admin.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },

  {
    path: '/menu',
    element: <Menu />,
  },

  {
    path: '/admin',
    element: <Admin />,
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
