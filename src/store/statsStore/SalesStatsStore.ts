import { makeAutoObservable } from 'mobx'
import { ISold } from './ISold'
import { supabase } from '../../supabase/config'
import { interval } from 'rxjs'
import { map, take } from 'rxjs/operators'

class SalesStatsStore {
  rootStore: any
  soldStat: ISold = <ISold>({} as ISold)
  soldStats: ISold[] = []

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
    this.listenToSoldChanges()
    this.getSoldStats()
  }

  save = async () => {
    supabase.from('salesStats').insert([
      {
        minterAddress: this.soldStat.minterAddress,
        buyerAddress: this.soldStat.buyerAddress,
        ipfsFileHash: this.soldStat.ipfsFileHash,
        chainId: this.soldStat.chainId,
        tokenId: this.soldStat.tokenId,
        collectibleCost: this.soldStat.collectibleCost,
        collectibleName: this.soldStat.collectibleName,
        type: this.soldStat.type,
      },
    ])
  }

  getSoldStats() {
    supabase
      .from('salesStats')
      .select('*')
      .then((response) => {
        if (!response.error) {
          this.iterateOverSoldStatsForDisplay(response.data)
        }
      })
  }

  iterateOverSoldStatsForDisplay(soldStats: any) {
    interval(1)
      .pipe(
        take(soldStats.length),
        map((index) => soldStats[index]),
      )
      .subscribe((soldStat: any) => {
        this.soldStats.push(soldStat)
      })
  }

  listenToSoldChanges() {
    supabase
      .from('salesStats')
      .on('INSERT', (payload) => {
        this.soldStats.push(payload.new)
      })
      .subscribe()
  }
}
export { SalesStatsStore }
