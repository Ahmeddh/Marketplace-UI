import { makeAutoObservable } from 'mobx'
import polygonMarketAbi from '../../abi/polygon/PolNftizeMarketAbi.json'
import ethereumMarketAbi from '../../abi/ethereum/EthNftizeMarketAbi.json'

import polygonActionAbi from '../../abi/polygon/PolNftizeAuctionAbi.json'
import ethereumAuctionAbi from '../../abi/ethereum/EthNftizeAuctionAbi.json'
import { ethers } from 'ethers'

class ChainStore {
  rootStore: any
  contract: any
  address: any

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    this.contract = null
    this.address = ''
    makeAutoObservable(this)
  }

  switchMarketContract(chainId: any): any {
    switch (chainId) {
      case 3:
        this.contract = new ethers.Contract(
          ethereumMarketAbi.address,
          ethereumMarketAbi.abi,
          this.rootStore.connectionStore.signer,
        )
        break
      case 80001:
        this.contract = new ethers.Contract(
          polygonMarketAbi.address,
          polygonMarketAbi.abi,
          this.rootStore.connectionStore.signer,
        )
        break
      default:
        break
    }
    return this.contract
  }

  switchAuctionContract(chainId: any): any {
    switch (chainId) {
      case 3:
        this.contract = new ethers.Contract(
          ethereumAuctionAbi.address,
          ethereumAuctionAbi.abi,
          this.rootStore.connectionStore.signer,
        )
        break

      case 80001:
        this.contract = new ethers.Contract(
          polygonActionAbi.address,
          polygonActionAbi.abi,
          this.rootStore.connectionStore.signer,
        )
        break
      default:
        break
    }
    return this.contract
  }
}
export { ChainStore }
