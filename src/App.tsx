import React from 'react'
import { Routes } from '/@/router'
import { stores, StoresProvider } from './store'

const App = () => {
  return (
    <StoresProvider value={stores}>
      <Routes />
    </StoresProvider>
  )
}

export default App
