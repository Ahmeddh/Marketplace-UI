export interface ICollectible {
  id: string
  tokenId: string
  creator: string
  seller: string
  buyer: string
  title: string
  cost: string
  description: string
  ipfsFileHash: string
  ipfsMetadataHash: string
  dateAdded: Date
  isMinted: boolean
  isApprovedForSale: boolean
  isAddedToMarket: boolean
  isAddedToBidding: boolean
  isSold: boolean
  isProcessing: boolean
  transactionHash: string
  transactionType: string
  chainId: number
  currency: string
  type: string
}
