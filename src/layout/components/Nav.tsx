import React from 'react'
import { Observer } from 'mobx-react-lite'
import { useStore } from '/@/hooks'
import { WalletIcon } from '@heroicons/react/24/outline'

interface NavProps {
  children: {
    title?: React.ReactNode
    default?: React.ReactNode
    info?: React.ReactNode
  }
}

const Nav: React.FC<NavProps> = ({ children }) => {
  const connectionStore = useStore('connectionStore')

  return (
    <Observer>
      {() => (
        <nav className="bg-gray-800 fixed top-0 left-0 w-screen z-10">
          <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
            <div className="relative flex items-center justify-between h-16 overflow-x-auto overflow-y-hidden">
              <div className="items-center">
                <div className="text-gray-300 text-2xl flex-shrink-0 px-3 rounded-md font-medium">
                  {'Nftize'}
                </div>
                <div className="flex justify-center text-xs">{'Marketplace'}</div>
              </div>
              <div className="hidden sm:hidden md:hidden lg:flex xl:flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                <div className="sm:block sm:ml-6">
                  <div className="flex space-x-4 select-none">{children?.default ?? 'null'}</div>
                </div>
              </div>

              <button
                onClick={() => connectionStore.connectToWallet()}
                className="hidden sm:hidden md:hidden hover:bg-indigo-700 hover:border-indigo-700 border-2 border-gray-300 lg:flex xl:flex text-gray-300 flex-shrink-0 px-3 py-2 rounded-md text-sm font-medium"
              >
                <WalletIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />

                <div>
                  {connectionStore.isAuthenticated ? (
                    `${String(connectionStore.address).substring(0, 8)}...${String(
                      connectionStore.address,
                    ).substring(34)}`
                  ) : (
                    <span>Connect Wallet</span>
                  )}
                </div>
              </button>
            </div>
          </div>
        </nav>
      )}
    </Observer>
  )
}

export default Nav
