import { makeAutoObservable } from 'mobx'
import * as IPFS from 'ipfs-core'
import { IFile } from './IFile'
import { useStore } from '/@/hooks'
import CollectiblesModel from '../collectiblesStore/CollectiblesModel'

export default class IpfsStore {
  rootStore: any
  isPinning: boolean = false
  updateWindowIsOpen: boolean = false
  saveWindowIsOpen: boolean = false
  file: IFile = <IFile>({} as IFile)
  client: any
  collectiblesStore = useStore('collectiblesStore')
  connectionStore = useStore('connectionStore')

  constructor(_rootStore: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
    this.initIpfs()
  }

  private initIpfs = async () => {
    this.client = await IPFS.create()
  }

  getFileFormat(fileFormat: string) {
    switch (fileFormat.toLowerCase()) {
      case 'mp4':
        this.collectiblesStore.collectible.type = 'video'
        break

      case 'mp3':
        this.collectiblesStore.collectible.type = 'audio'
        break

      case 'jpeg':
        this.collectiblesStore.collectible.type = 'image'
        break

      case 'jpg':
        this.collectiblesStore.collectible.type = 'image'
        break

      case 'png':
        this.collectiblesStore.collectible.type = 'image'
        break

      default:
        break
    }
  }

  toggleSaveWindow(flag: any) {
    this.saveWindowIsOpen = flag
  }

  pin = async () => {
    this.isPinning = true
    const ipfsFilePath = await this.client.add(this.file.image)

    console.log(ipfsFilePath.path)
    const data = JSON.stringify({
      title: this.file.name,
      description: this.file.description,
      image: `https://ipfs.co/ipfs/${ipfsFilePath}`,
    })

    const metadataFilePath = await this.client.add(data)

    this.collectiblesStore.collectible.tokenId = ''
    this.collectiblesStore.collectible.creator = this.connectionStore.address
    this.collectiblesStore.collectible.seller = this.connectionStore.address
    this.collectiblesStore.collectible.buyer = ''
    this.collectiblesStore.collectible.title = this.file.name
    this.collectiblesStore.collectible.description = this.file.description
    this.collectiblesStore.collectible.cost = this.file.cost
    this.collectiblesStore.collectible.ipfsFileHash = ipfsFilePath.path
    this.collectiblesStore.collectible.ipfsMetadataHash = metadataFilePath.path
    this.collectiblesStore.collectible.dateAdded = new Date()
    this.collectiblesStore.collectible.isMinted = false
    this.collectiblesStore.collectible.isApprovedForSale = false
    this.collectiblesStore.collectible.isAddedToMarket = false
    this.collectiblesStore.collectible.isAddedToBidding = false
    this.collectiblesStore.collectible.isSold = false
    this.collectiblesStore.collectible.isProcessing = false
    this.collectiblesStore.collectible.transactionHash = ''
    this.collectiblesStore.collectible.transactionType = ''
    this.collectiblesStore.collectible.chainId = this.connectionStore.chainId

    switch (this.connectionStore.chainId) {
      case 80001:
        this.collectiblesStore.collectible.currency = 'MATIC'
        break

      case 3:
        this.collectiblesStore.collectible.currency = 'ETH'
        break

      default:
        break
    }
    // console.log(this.rootStore.collectiblesStore.collectible);
    const collectiblesModel = new CollectiblesModel()
    collectiblesModel.save(this.collectiblesStore.collectible)
  }
}
