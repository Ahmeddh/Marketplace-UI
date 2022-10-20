import React from 'react'
import { Observer } from 'mobx-react-lite'

//import { useStore, useClickOutSide } from '../hooks'

const Marketplace = () => {
  return (
    <Observer>
      {() => (
        <div className="container mx-auto pt-19">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            <a
              href="https://www.kindacode.com"
              className="flex flex-col bg-white drop-shadow hover:drop-shadow-lg hover:opacity-70 rounded-md"
            >
              <img
                src=" https://www.kindacode.com/wp-content/uploads/2022/07/kindacode-example.png"
                alt="Fiction Product"
                className="h-36 object-cover rounded-tl-md rounded-tr-md"
              />

              <div className="px-3 py-2">
                <h1 className="font-semibold">Product One</h1>
                <p className="text-sm">$69.69</p>
              </div>
            </a>

            <a
              href="https://www.kindacode.com"
              className="flex flex-col bg-white drop-shadow hover:drop-shadow-lg hover:opacity-70 rounded-md"
            >
              <img
                src=" https://www.kindacode.com/wp-content/uploads/2022/07/kindacode-example.png"
                alt="Fiction Product"
                className="h-36 object-cover rounded-tl-md rounded-tr-md"
              />

              <div className="px-3 py-2">
                <h1 className="font-semibold">Product Two</h1>
                <p className="text-sm">$69.69</p>
              </div>
            </a>

            <a
              href="https://www.kindacode.com"
              className="flex flex-col bg-white drop-shadow hover:drop-shadow-lg hover:opacity-70 rounded-md"
            >
              <img
                src=" https://www.kindacode.com/wp-content/uploads/2022/07/kindacode-example.png"
                alt="Fiction Product"
                className="h-36 object-cover rounded-tl-md rounded-tr-md"
              />

              <div className="px-3 py-2">
                <h1 className="font-semibold">Product Three</h1>
                <p className="text-sm">$69.69</p>
              </div>
            </a>

            <a
              href="https://www.kindacode.com"
              className="flex flex-col bg-white drop-shadow hover:drop-shadow-lg hover:opacity-70 rounded-md"
            >
              <img
                src=" https://www.kindacode.com/wp-content/uploads/2022/07/kindacode-example.png"
                alt="Fiction Product"
                className="h-36 object-cover rounded-tl-md rounded-tr-md"
              />

              <div className="px-3 py-2">
                <h1 className="font-semibold">Product Four</h1>
                <p className="text-sm">$69.69</p>
              </div>
            </a>

            <a
              href="https://www.kindacode.com"
              className="flex flex-col bg-white drop-shadow hover:drop-shadow-lg hover:opacity-70 rounded-md"
            >
              <img
                src=" https://www.kindacode.com/wp-content/uploads/2022/07/kindacode-example.png"
                alt="Fiction Product"
                className="h-36 object-cover rounded-tl-md rounded-tr-md"
              />

              <div className="px-3 py-2">
                <h1 className="font-semibold">Product Five</h1>
                <p className="text-sm">$69.69</p>
              </div>
            </a>

            <a
              href="https://www.kindacode.com"
              className="flex flex-col bg-white drop-shadow hover:drop-shadow-lg hover:opacity-70 rounded-md"
            >
              <img
                src=" https://www.kindacode.com/wp-content/uploads/2022/07/kindacode-example.png"
                alt="Fiction Product"
                className="h-36 object-cover rounded-tl-md rounded-tr-md"
              />

              <div className="px-3 py-2">
                <h1 className="font-semibold">Product Six</h1>
                <p className="text-sm">$69.69</p>
              </div>
            </a>

            <a
              href="https://www.kindacode.com"
              className="flex flex-col bg-white drop-shadow hover:drop-shadow-lg hover:opacity-70 rounded-md"
            >
              <img
                src=" https://www.kindacode.com/wp-content/uploads/2022/07/kindacode-example.png"
                alt="Fiction Product"
                className="h-36 object-cover rounded-tl-md rounded-tr-md"
              />

              <div className="px-3 py-2">
                <h1 className="font-semibold">Product Seven</h1>
                <p className="text-sm">$69.69</p>
              </div>
            </a>

            <a
              href="https://www.kindacode.com"
              className="flex flex-col bg-white drop-shadow hover:drop-shadow-lg hover:opacity-70 rounded-md"
            >
              <img
                src=" https://www.kindacode.com/wp-content/uploads/2022/07/kindacode-example.png"
                alt="Fiction Product"
                className="h-36 object-cover rounded-tl-md rounded-tr-md"
              />

              <div className="px-3 py-2">
                <h1 className="font-semibold">Product Eight</h1>
                <p className="text-sm">$69.69</p>
              </div>
            </a>
          </div>
        </div>
      )}
    </Observer>
  )
}

export default Marketplace
