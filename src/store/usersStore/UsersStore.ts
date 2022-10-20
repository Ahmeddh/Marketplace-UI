import { makeAutoObservable } from 'mobx'
import { IUser } from './IUser'
import { supabase } from '../../supabase/config'
import { interval } from 'rxjs'
import { map, take } from 'rxjs/operators'

class UsersStore {
  rootStore: any
  user: IUser = <IUser>({} as IUser)
  users: IUser[] = []
  usersSearch: IUser[] = []
  displayPage = 'Users'
  isSigningUp = false
  isLoggedIn = false
  isLoggingIn = false
  isLoading = false
  email = ''
  password = ''
  passwordRetype = ''
  username = ''

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
    this.listenToUsersChanges()
    this.getUsers()
    this.checkSession()
  }

  getUsers() {
    this.isLoading = true
    supabase
      .from('users')
      .select('*')
      .then((response) => {
        this.isLoading = false
        if (!response.error) {
          this.iterateOverUsers(response.data)
        }
      })
  }

  checkNewUsers() {
    supabase
      .from('users')
      .select('*')
      .then((response) => {
        this.isLoading = false
        if (!response.error) {
          this.iterateOverUsers(response.data)
        }
      })
  }

  iterateOverUsers(users: any) {
    interval(1)
      .pipe(
        take(users.length),
        map((index) => users[index]),
      )
      .subscribe((user: any) => {
        const newUser = this.getUserByUid(user.uid)
        if (!newUser) {
          this.users.push(user)
          this.usersSearch.push(user)
        }
      })
  }

  signup = () => {
    return supabase.auth.signUp(
      {
        email: this.user.email,
        password: this.password,
      },
      {
        data: {
          name: this.user.name,
        },
      },
    )
  }

  saveProfile = (uid?: string) => {
    return supabase.from('users').insert([
      {
        name: this.user.name,
        email: this.user.email,
        uid: uid?.toString(),
      },
    ])
  }

  login = () => {
    return supabase.auth.signIn({
      email: this.email,
      password: this.password,
    })
  }

  logout = async () => {
    await supabase.auth.signOut()
    //this.checkSession()
  }

  checkSession = async () => {
    supabase.auth.onAuthStateChange((event, session) => {
      if (event == 'SIGNED_IN') {
        this.isLoggedIn = true
      } else {
        this.isLoggedIn = false
      }
    })
  }

  getUserProfile = async (uid?: string) => {
    const { data, error } = await supabase.from('users').select('*').match({ uid: uid }).single()

    if (!error) {
      this.isLoggingIn = false
      this.isLoggedIn = true
    }
  }

  getUserByIndex(userId: string) {
    return this.users.findIndex((user) => user.id == userId)
  }

  getUserByUid(uid: string) {
    return this.users.find((user) => user.uid == uid)
  }

  listenToUsersChanges() {
    supabase
      .from('users')
      .on('INSERT', (payload) => {
        this.users.push(payload.new)
        this.usersSearch.push(payload.new)
      })
      .on('UPDATE', (payload) => {
        this.users[this.getUserByIndex(payload.new.id)]!.name = payload.new.name
        this.users[this.getUserByIndex(payload.new.id)]!.email = payload.new.email
      })
      .subscribe()
  }
}
export { UsersStore }
