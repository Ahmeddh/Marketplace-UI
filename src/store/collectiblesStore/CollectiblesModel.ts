import { supabase } from '../../supabase/config'
import { ICollectible } from './ICollectible'

export default class CollectiblesModel {
  save = async (collectible: ICollectible) => {
    await supabase.from('collectibles').insert([
      {
        tokenId: collectible.tokenId,
        creator: collectible.creator,
        seller: collectible.seller,
        buyer: collectible.buyer,
        title: collectible.title,
        description: collectible.description,
        cost: collectible.cost,
        ipfsFileHash: collectible.ipfsFileHash,
        ipfsMetadataHash: collectible.ipfsMetadataHash,
        dateAdded: collectible.dateAdded,
        isMinted: collectible.isMinted,
        isApprovedForSale: collectible.isApprovedForSale,
        isAddedToMarket: collectible.isAddedToMarket,
        isAddedToBidding: collectible.isAddedToBidding,
        isSold: collectible.isSold,
        isProcessing: collectible.isProcessing,
        transactionHash: collectible.transactionHash,
        transactionType: collectible.transactionType,
        chainId: collectible.chainId,
        currency: collectible.currency,
        type: collectible.type,
      },
    ])
  }

  update(collectible: ICollectible) {
    return supabase
      .from('collectibles')
      .update({
        tokenId: collectible.tokenId,
        creator: collectible.creator,
        seller: collectible.seller,
        buyer: collectible.buyer,
        title: collectible.title,
        description: collectible.description,
        cost: collectible.cost,
        ipfsFileHash: collectible.ipfsFileHash,
        ipfsMetadataHash: collectible.ipfsMetadataHash,
        dateAdded: collectible.dateAdded,
        isMinted: collectible.isMinted,
        isApprovedForSale: collectible.isApprovedForSale,
        isAddedToMarket: collectible.isAddedToMarket,
        isAddedToBidding: collectible.isAddedToBidding,
        isSold: collectible.isSold,
        isProcessing: collectible.isProcessing,
        transactionHash: collectible.transactionHash,
        transactionType: collectible.transactionType,
        chainId: collectible.chainId,
        currency: collectible.currency,
        type: collectible.type,
      })
      .match({ id: collectible.id })
  }
}
