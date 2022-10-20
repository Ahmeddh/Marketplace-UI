export interface ISold {
  id: string
  collectibleName: string
  ipfsFileHash: string
  chainId: string
  tokenId: string
  collectibleCost: string
  minterAddress: string
  buyerAddress: string
  type: string
  date: Date
}
