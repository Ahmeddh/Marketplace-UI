import { makeAutoObservable } from 'mobx'
import { IMinted } from './IMinted'
import { supabase } from '../../supabase/config'
import { interval } from 'rxjs'
import { map, take } from 'rxjs/operators'

class MintedStatsStore {
  rootStore: any
  mintedStat: IMinted = <IMinted>({} as IMinted)
  mintedStats: IMinted[] = []

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
    this.listenToMintedChanges()
    this.getMintedStats()
  }

  save = async () => {
    await supabase.from('mintedStats').insert([
      {
        minterAddress: this.mintedStat.minterAddress,
        ipfsFileHash: this.mintedStat.ipfsFileHash,
        chainId: this.mintedStat.chainId,
        tokenId: this.mintedStat.tokenId,
        collectibleCost: this.mintedStat.collectibleCost,
        collectibleName: this.mintedStat.collectibleName,
        type: this.mintedStat.type,
      },
    ])
  }

  getMintedStats() {
    supabase
      .from('mintedStats')
      .select('*')
      .then((response) => {
        if (!response.error) {
          this.iterateOverMintStatsForDisplay(response.data)
        }
      })
  }

  iterateOverMintStatsForDisplay(mintedStats: any) {
    interval(1)
      .pipe(
        take(mintedStats.length),
        map((index) => mintedStats[index]),
      )
      .subscribe((mintedStat: any) => {
        this.mintedStats.push(mintedStat)
      })
  }

  listenToMintedChanges() {
    supabase
      .from('mintedStats')
      .on('INSERT', (payload) => {
        this.mintedStats.push(payload.new)
      })
      .subscribe()
  }
}
export { MintedStatsStore }
