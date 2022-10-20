import { createContext } from 'react'
import { CollectiblesStore } from './collectiblesStore/CollectiblesStore'
import { ChainStore } from './chainStore/ChainStore'
import { ConnectionStore } from './connectionStore/ConnectionStore'
import { ListedStatsStore } from './statsStore/ListedStatsStore'
import { MintedStatsStore } from './statsStore/MintedStatsStore'
import { SalesStatsStore } from './statsStore/SalesStatsStore'

const stores = Object.freeze({
  collectiblesStore: new CollectiblesStore(),
  chainStore: new ChainStore(),
  connectionStore: new ConnectionStore(),
  listendStatsStore: new ListedStatsStore(),
  mintedStatsStore: new MintedStatsStore(),
  salesStatsStore: new SalesStatsStore(),
})

const storesContext = createContext(stores)
const StoresProvider = storesContext.Provider
export { stores, storesContext, StoresProvider }
