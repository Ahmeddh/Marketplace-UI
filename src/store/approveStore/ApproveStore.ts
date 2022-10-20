import { makeAutoObservable } from 'mobx'
import CollectiblesModel from '../collectiblesStore/CollectiblesModel'
import { ICollectible } from '../collectiblesStore/ICollectible'

export default class ApproveStore {
  rootStore: any

  constructor(_rootStore: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
  }

  approveCollectible = async (collectible: ICollectible) => {
    const contract = this.rootStore.chainStore.switchNftContract(
      this.rootStore.connectionStore.chainId,
    )

    let transaction = null
    const tokenId = collectible.tokenId
    transaction = await contract.approveForSale(tokenId)
    if (transaction) {
      try {
        const collectibleToApprove = collectible
        collectibleToApprove.transactionHash = transaction.hash
        collectibleToApprove.transactionType = 'Approving'
        collectibleToApprove.isProcessing = true

        const collectiblesModel = new CollectiblesModel()
        collectiblesModel.update(collectibleToApprove)
      } catch (error) {}
    }
  }
}
