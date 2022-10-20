import { makeAutoObservable } from 'mobx'
import CollectiblesModel from '../collectiblesStore/CollectiblesModel'
import { ICollectible } from '../collectiblesStore/ICollectible'

export default class MintStore {
  rootStore: any

  mintTimestamp: number

  constructor(_rootStore: any) {
    this.rootStore = _rootStore
    this.mintTimestamp = 0
    makeAutoObservable(this)
  }

  mintCollectible = async (collectible: ICollectible) => {
    let transaction = null
    const contract = this.rootStore.chainStore.switchMarketContract(
      this.rootStore.connectionStore.chainId,
    )

    const uri = `https://ipfs.infura.io/ipfs/${collectible.ipfsMetadataHash}`
    transaction = await contract.mintToken(uri)
    if (transaction) {
      try {
        const collectibleToBeMinted: ICollectible = collectible
        collectibleToBeMinted.transactionHash = transaction.hash
        collectibleToBeMinted.transactionType = 'Minting'
        collectibleToBeMinted.isProcessing = true
        const collectiblesModel = new CollectiblesModel()
        collectiblesModel.update(collectibleToBeMinted)
      } catch (error) {}
    }
  }
}
