import { makeAutoObservable } from 'mobx'
import { IListed } from './IListed'
import { supabase } from '../../supabase/config'
import { interval } from 'rxjs'
import { map, take } from 'rxjs/operators'

class ListedStatsStore {
  rootStore: any
  listedStat: IListed = <IListed>({} as IListed)
  listedStats: IListed[] = []

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
    this.listenToListedChanges()
    this.getListedStats()
  }

  save = async () => {
    await supabase.from('listedStats').insert([
      {
        minterAddress: this.listedStat.minterAddress,
        ipfsFileHash: this.listedStat.ipfsFileHash,
        chainId: this.listedStat.chainId,
        tokenId: this.listedStat.tokenId,
        collectibleCost: this.listedStat.collectibleCost,
        collectibleName: this.listedStat.collectibleName,
        type: this.listedStat.type,
      },
    ])
  }

  getListedStats() {
    supabase
      .from('listedStats')
      .select('*')
      .then((response) => {
        if (!response.error) {
          this.iterateOverListStatsForDisplay(response.data)
        }
      })
  }

  iterateOverListStatsForDisplay(listedStats: any) {
    interval(1)
      .pipe(
        take(listedStats.length),
        map((index) => listedStats[index]),
      )
      .subscribe((listedStat: any) => {
        this.listedStats.push(listedStat)
      })
  }

  listenToListedChanges() {
    supabase
      .from('listedStats')
      .on('INSERT', (payload) => {
        this.listedStats.push(payload.new)
      })
      .subscribe()
  }
}
export { ListedStatsStore }
