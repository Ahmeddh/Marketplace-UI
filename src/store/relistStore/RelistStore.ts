import { makeAutoObservable } from 'mobx'
import { ethers } from 'ethers'
import CollectiblesModel from '../collectiblesStore/CollectiblesModel'
import { ICollectible } from '../collectiblesStore/ICollectible'

class RelistStore {
  rootStore: any

  isAuthenticated: boolean = false

  totalProfit: string = ''

  cost: string = ''

  updateWindowIsOpen: boolean = false

  saveWindowIsOpen: boolean = false

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
  }

  toggleSaveWindow(flag: any) {
    this.saveWindowIsOpen = flag
  }

  relistCollectible = async (collectible: ICollectible) => {
    const contract = this.rootStore.chainStore.switchMarketContract(
      this.rootStore.connectionStore.chainId,
    )

    let transaction = null

    const listingPrice = await contract.getNftizeListingPrice()
    const newCost = ethers.utils.parseUnits(this.cost, 'ether')
    const { tokenId } = collectible

    transaction = await contract.resellItem(tokenId, newCost, {
      value: listingPrice,
    })

    if (transaction) {
      try {
        const collectibleToRelist = collectible
        collectibleToRelist.transactionHash = transaction.hash
        collectibleToRelist.transactionType = 'Relisting'
        collectibleToRelist.isProcessing = true
        collectibleToRelist.cost = this.cost
        const collectiblesModel = new CollectiblesModel()
        collectiblesModel.update(collectibleToRelist)
      } catch (error) {
        console.log(error)
      }
    }
  }
}
export default RelistStore
