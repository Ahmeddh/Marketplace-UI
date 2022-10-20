import React from 'react'
import { Observer } from 'mobx-react-lite'
import { useStore } from '/@/hooks'

const Collectibles = () => {
  return (
    <Observer>
      {() => (
        <div className="flex h-80 bg-gray-900 container flex flex-col px-6 py-4 mx-auto space-y-6 lg:h-128 lg:py-16 lg:flex-row lg:items-center lg:space-x-6">
          <h2 className="text-white">About</h2>
        </div>
      )}
    </Observer>
  )
}

export default Collectibles
