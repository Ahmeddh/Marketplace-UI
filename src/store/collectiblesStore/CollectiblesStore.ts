import { makeAutoObservable } from 'mobx'
import { ICollectible } from './ICollectible'

class CollectiblesStore {
  rootStore: any
  updateTimestamp: any
  collectible: ICollectible = <ICollectible>({} as ICollectible)
  collectibles: ICollectible[] = []
  isSaving: boolean = false

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
  }

  mintedCollectibles(ethAddress: any) {
    return this.collectibles.filter(
      (collectible) =>
        collectible.isMinted == true &&
        collectible.isApprovedForSale == false &&
        collectible.seller == ethAddress,
    )
  }

  pinnedCollectibles(ethAddress: any) {
    return this.collectibles.filter(
      (collectible) => collectible.isMinted == false && collectible.seller == ethAddress,
    )
  }

  approvedCollectibles(ethAddress: any) {
    return this.collectibles.filter(
      (collectible) =>
        collectible.isApprovedForSale == true &&
        (collectible.isAddedToMarket == false || collectible.isAddedToBidding == true) &&
        (collectible.isAddedToMarket == true || collectible.isAddedToBidding == false) &&
        collectible.seller == ethAddress,
    )
  }

  collectiblesOnTheMarket(ethAddress: any) {
    return this.collectibles.filter(
      (collectible) =>
        collectible.isAddedToMarket == true &&
        collectible.seller == ethAddress &&
        collectible.isSold == false,
    )
  }

  collectiblesOnBid(ethAddress: any) {
    return this.collectibles.filter(
      (collectible) =>
        collectible.isAddedToBidding == true &&
        collectible.seller == ethAddress &&
        collectible.isSold == false,
    )
  }

  marketPlace() {
    return this.collectibles.filter(
      (collectible) => collectible.isAddedToMarket == true, // && collectible.isSold === false
    )
  }

  bids() {
    return this.collectibles.filter(
      (collectible) => collectible.isAddedToBidding == true && collectible.isSold == false,
    )
  }

  soldCollectibles(ethAddress: any) {
    return this.collectibles.filter(
      (collectible) => collectible.isSold == true && collectible.seller == ethAddress,
    )
  }

  purchasedCollectibles(ethAddress: any) {
    return this.collectibles.filter(
      (collectible) => collectible.isSold == true && collectible.buyer == ethAddress,
    )
  }

  getCollectibleIndex(id: string): number {
    return this.collectibles.findIndex((collectible: ICollectible) => collectible.id == id)
  }

  getCollectibleById(id: string) {
    return this.collectibles.find((collectible) => collectible.id == id)
  }
}
export { CollectiblesStore }
