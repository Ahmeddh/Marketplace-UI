import { makeAutoObservable } from 'mobx'
import { interval } from 'rxjs'
import { map, take } from 'rxjs/operators'
import { useStore } from '/@/hooks'
import { supabase } from '../../supabase/config'

class CollectiblesChangesStore {
  index: number = 0
  rootStore: any
  collectiblesStore = useStore('collectiblesStore')

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
    this.listenToCollectiblesChanges()
  }

  iterateOverCollectiblesForDisplay(collectibles: any) {
    interval(1)
      .pipe(
        take(collectibles.length),
        map((index) => collectibles[index]),
      )
      .subscribe((collectible: any) => {
        const newCollectible = this.collectiblesStore.getCollectibleById(collectible.id)
        if (newCollectible) {
          this.collectiblesStore.collectibles.push(collectible)
        }
      })
  }

  listenToCollectiblesChanges() {
    supabase
      .from('collectibles')
      .on('INSERT', (payload) => {
        this.iterateOverCollectiblesForDisplay(payload.new)
      })
      .on('UPDATE', (payload) => {
        this.collectiblesStore.collectibles[
          this.collectiblesStore.getCollectibleIndex(payload.new.id)
        ] = payload.new
      })
      .subscribe()
  }
}
export { CollectiblesChangesStore }
