import React from 'react'
import { Observer } from 'mobx-react-lite'
import nft from '../assets/nft.png'

const Home = () => {
  return (
    <Observer>
      {() => (
        <div className="container mx-auto pt-19">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex justify-center text-6xl border-2 border-gray-300 rounded-xl p-6 bg-gray-100">
              1
            </div>
            <div className="flex justify-center text-6xl border-2 border-gray-300 rounded-xl p-6 bg-gray-100">
              2
            </div>
            <div className="flex justify-center text-6xl border-2 border-gray-300 rounded-xl p-6 bg-gray-100">
              3
            </div>
            <div className="flex justify-center text-6xl border-2 border-gray-300 rounded-xl p-6 bg-gray-100">
              4
            </div>
          </div>
        </div>
      )}
    </Observer>
  )
}

export default Home

/*  
 <div className="grid grid-cols-1 md:grid-cols-3 mt-10 p-8">
          <div className="text-center md:text-left sm:text-center md:col-span-2">
            <div className="p-2 text-3xl lg:text-4xl text-white">The largest NFT marketplace</div>
            <div className="p-2 text-xs sm:text-sm">
              <div className="text-gray-300">
                Digital marketplace for crypto collectibles and non-fungible tokens.
              </div>
              <div className="text-gray-300">Buy, sell, and discover exclusive digital assets.</div>
            </div>
            <div className="justify-center p-2">
              <button className="rounded-md bg-indigo-500 p-2 text-base font-medium leading-6 text-gray-100 hover:bg-gray-800 sm:text-sm">
                Explore
              </button>
              <button className="ml-5 rounded-md bg-indigo-500 p-2 text-base font-medium leading-6 text-gray-100 hover:bg-gray-800 sm:text-sm">
                Create
              </button>
            </div>
          </div>
          <div>
            <img classname="mt-5 lg:w-100" src={nft} />
          </div>
        </div>

 */

/*
 <div className="flex justify-center h-80 bg-gray-900 container flex flex-col px-6 py-4 mx-auto space-y-6 lg:h-128 lg:py-16 lg:flex-row lg:items-center lg:space-x-6">
            <div>
              <div className="mt-20 ml-10 max-w-lg lg:mx-12 lg:order-2 relative">
                <div className="p-2 text-4xl text-white">The largest NFT marketplace</div>
                <div className="p-2">
                  <div className="text-gray-300">
                    Digital marketplace for crypto collectibles and non-fungible tokens.
                  </div>
                  <div className="text-gray-300">
                    Buy, sell, and discover exclusive digital assets.
                  </div>
                </div>
                <div className="p-2">
                  <button
                    onClick={() => {
                      // setTimestamp(new Date().getTime());
                      // mintStore.mintTimestamp += 1;
                      // console.log(mintStore.mintTimestamp);
                    }}
                    className="justify-center rounded-md bg-indigo-500 p-2 text-base font-medium leading-6 text-gray-100 hover:bg-gray-800 sm:text-sm"
                  >
                    Explore
                  </button>

                  <button className="ml-5 justify-center rounded-md bg-indigo-500 p-2 text-base font-medium leading-6 text-gray-100 hover:bg-gray-800 sm:text-sm">
                    Create
                  </button>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center w-full h-96 lg:w-1/2">
              <img className="mt-50 mr-5" src={nft} />
            </div>
          </div>
          <div className="text-white bg-black">this is it</div>

 */
