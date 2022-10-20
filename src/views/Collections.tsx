import React from 'react'
import { Observer } from 'mobx-react-lite'
import { useStore } from '/@/hooks'

const Collections = () => {
  return (
    <Observer>
      {() => (
        <div>
          <h2>About</h2>
        </div>
      )}
    </Observer>
  )
}

export default Collections
