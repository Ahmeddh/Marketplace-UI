import React from 'react'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'
import { useStore } from '/@/hooks'
import { Observer } from 'mobx-react-lite'

import Nav from './components/Nav'
import Main from './components/Main'

const navbarList = [
  {
    id: 1,
    label: 'Home',
    name: 'Home',
    path: '/default/home',
  },
  {
    id: 2,
    label: 'Marketplace',
    name: 'Marketplace',
    path: '/default/marketplace',
  },
  {
    id: 3,
    label: 'Collections',
    name: 'Collections',
    path: '/default/collections',
  },
  {
    id: 4,
    label: 'My Collectibles',
    name: 'Collectibles',
    path: '/default/collectibles',
  },
]

const Default = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const connectionStore = useStore('connectionStore')

  const navChildren = {
    default: (
      <Observer>
        {() => (
          <>
            {navbarList.map(({ path, name, label }) => {
              if (name !== 'Collectibles') {
                return (
                  <button
                    key={name}
                    className={`hover:bg-gray-700 text-white flex-shrink-0 px-3 py-2 rounded-md text-sm font-medium ${
                      path === pathname && 'bg-gray-900'
                    } ${path !== pathname && 'text-gray-300'}`}
                    onClick={() => navigate(path)}
                  >
                    {label}
                  </button>
                )
              }

              if (name === 'Collectibles' && connectionStore.isAuthenticated) {
                return (
                  <button
                    key={name}
                    className={`hover:bg-gray-700 text-white flex-shrink-0 px-3 py-2 rounded-md text-sm font-medium ${
                      path === pathname && 'bg-gray-900'
                    } ${path !== pathname && 'text-gray-300'}`}
                    onClick={() => navigate(path)}
                  >
                    {label}
                  </button>
                )
              }
            })}
          </>
        )}
      </Observer>
    ),
  }

  return (
    <Observer>
      {() => (
        <>
          <header className="sticky top-0 z-50">
            <Nav children={navChildren} />
          </header>
          <Main children={<Outlet />} />
        </>
      )}
    </Observer>
  )
}

export default Default
