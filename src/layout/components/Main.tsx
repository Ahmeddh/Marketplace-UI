import React from 'react'

const Main: React.FC<{ children: any }> = (props) => {
  const { children } = props
  return <main className={`flex text-white flex-col min-h-full`}>{children}</main>
}

export default Main
