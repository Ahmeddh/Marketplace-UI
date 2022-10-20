import { makeAutoObservable } from 'mobx'
import { ethers } from 'ethers'
import CollectiblesModel from '../collectiblesStore/CollectiblesModel'
import { ICollectible } from '../collectiblesStore/ICollectible'

class ListingStore {
  rootStore: any
  isAuthenticated: boolean = false

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
  }

  listCollectible = async (collectible: ICollectible) => {
    const contract = this.rootStore.chainStore.switchMarketContract(
      this.rootStore.connectionStore.chainId,
    )

    let transaction = null

    const listingPrice = await contract.getNftizeListingPrice()
    const askingPrice = ethers.utils.parseUnits(collectible.cost, 'ether')
    const { tokenId } = collectible

    transaction = await contract.addItemToMarket(tokenId, askingPrice, {
      value: listingPrice,
    })

    if (transaction) {
      try {
        const collectibleToList = collectible
        collectibleToList.transactionHash = transaction.hash
        collectibleToList.transactionType = 'Listing'
        collectibleToList.isProcessing = true

        const collectiblesModel = new CollectiblesModel()
        collectiblesModel.update(collectibleToList)
      } catch (error) {
        console.log(error)
      }
    }
  }
}
export default ListingStore
