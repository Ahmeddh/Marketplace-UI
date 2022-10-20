import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes as Routes_, Route, Navigate } from 'react-router-dom'

const genRoute = (route: Route) => {
  if (route.children.length === 0) {
    return <Route key={route.path} path={route.path} element={route.element} />
  } else {
    return (
      <Route key={route.path} path={route.path} element={route.element}>
        {route.children.map((route) => genRoute(route))}
      </Route>
    )
  }
}

const Layout = lazy(() => import('/@/layout'))
const Home = lazy(() => import('/@/views/Home'))
const Collections = lazy(() => import('/@/views/Collections'))
const Marketplace = lazy(() => import('/@/views/Marketplace'))
const Collectibles = lazy(() => import('/@/views/Collectibles'))

const routes: Route[] = [
  {
    path: '/',
    element: <Navigate replace to={'/default/home'} />,
    children: [],
  },
  {
    path: '/default',
    element: (
      <Suspense fallback={<>loading Layout</>}>
        <Layout />
      </Suspense>
    ),
    children: [
      {
        path: '/default/home',
        element: (
          <Suspense fallback={<>loading Home</>}>
            <Home />
          </Suspense>
        ),
        children: [],
      },
      {
        path: '/default/collections',
        element: (
          <Suspense fallback={<>loading collections</>}>
            <Collections />
          </Suspense>
        ),
        children: [],
      },
      {
        path: '/default/collectibles',
        element: (
          <Suspense fallback={<>loading collectibles</>}>
            <Collectibles />
          </Suspense>
        ),
        children: [],
      },
      {
        path: '/default/marketplace',
        element: (
          <Suspense fallback={<>loading Marketplace</>}>
            <Marketplace />
          </Suspense>
        ),
        children: [],
      },
      {
        path: '/default/*',
        element: <div>Not Found</div>,
        children: [],
      },
    ],
  },
  {
    path: '/*',
    element: <div>Not Found</div>,
    children: [],
  },
]

export const Routes = () => (
  <BrowserRouter>
    <Routes_>{routes.map((route) => genRoute(route))}</Routes_>
  </BrowserRouter>
)
