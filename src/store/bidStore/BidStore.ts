import { makeAutoObservable } from 'mobx'
import CollectiblesModel from '../collectiblesStore/CollectiblesModel'
import { ICollectible } from '../collectiblesStore/ICollectible'
import { ethers } from 'ethers'
// import Collectible from "../../components/Collectible";

export default class BidStore {
  rootStore: any
  bidTimeInSeconds: number = 120
  updateWindowIsOpen: boolean = false
  saveWindowIsOpen: boolean = false
  checkingBidInformation: boolean = false
  bidValue: string = ''

  bidEndDate: string = ''
  bidEndTime: string = ''

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
  }

  toggleSaveWindow(flag: any) {
    this.saveWindowIsOpen = flag
  }

  bidCollectible = async (collectible: ICollectible) => {
    const contract = this.rootStore.chainStore.switchAuctionContract(
      this.rootStore.connectionStore.chainId,
    )

    let transaction = null
    // eslint-disable-next-line prefer-destructuring
    const tokenId = collectible.tokenId
    // console.log(ethers.BigNumber.isBigNumber(ethers.utils));

    transaction = await contract.initiateBidding(tokenId, this.bidTimeInSeconds)
    if (transaction) {
      try {
        const collectibleToBid = collectible
        collectibleToBid.transactionHash = transaction.hash
        collectibleToBid.transactionType = 'Bidding'
        collectibleToBid.isProcessing = true

        const collectiblesModel = new CollectiblesModel()
        collectiblesModel.update(collectibleToBid)
      } catch (error) {
        console.log(error)
      }
    }
  }

  placeBid = async (collectible: ICollectible) => {
    const contract = this.rootStore.chainStore.switchAuctionContract(
      this.rootStore.connectionStore.chainId,
    )

    let transaction = null
    const { tokenId } = collectible

    const bidAmount = ethers.utils.parseUnits(this.bidValue.toString(), 'ether')

    transaction = await contract.bid(tokenId, {
      value: bidAmount,
    })

    if (transaction) {
      try {
        alert('your bid has been processed')
      } catch (error) {
        console.log(error)
      }
    }
  }

  withdrawBid = async (collectible: ICollectible) => {
    const contract = this.rootStore.chainStore.switchAuctionContract(
      this.rootStore.connectionStore.chainId,
    )

    let transaction = null
    // eslint-disable-next-line prefer-destructuring
    const tokenId = collectible.tokenId
    // console.log(ethers.BigNumber.isBigNumber(ethers.utils));

    transaction = await contract.withdraw(tokenId)
    if (transaction) {
      try {
        const collectibleToBid = collectible
        collectibleToBid.transactionHash = transaction.hash
        collectibleToBid.transactionType = 'Withdrawing'
        collectibleToBid.isProcessing = true

        const collectiblesModel = new CollectiblesModel()
        collectiblesModel.update(collectibleToBid)
      } catch (error) {
        console.log(error)
      }
    }
  }
}
