import { makeAutoObservable } from 'mobx'
import { ethers } from 'ethers'
import CollectiblesModel from '../collectiblesStore/CollectiblesModel'
import { ICollectible } from '../collectiblesStore/ICollectible'

class MarketStore {
  rootStore: any
  isAuthenticated: boolean = false
  totalProfit: string = ''

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
  }

  buyCollectible = async (collectible: ICollectible) => {
    const contract = this.rootStore.chainStore.switchMarketContract(
      this.rootStore.connectionStore.chainId,
    )

    let transaction = null

    const askingPrice = ethers.utils.parseUnits(collectible.cost, 'ether')
    const { tokenId } = collectible

    transaction = await contract.sellItem(tokenId, {
      value: askingPrice,
    })

    if (transaction) {
      try {
        const collectibleToSell = collectible
        collectibleToSell.transactionHash = transaction.hash
        collectibleToSell.transactionType = 'Selling'
        collectibleToSell.isProcessing = true
        const collectiblesModel = new CollectiblesModel()
        collectiblesModel.update(collectibleToSell)

        // this.rootStore.collectiblesStore.update();
      } catch (error) {}
    }
  }
}
export default MarketStore
