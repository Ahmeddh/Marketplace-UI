import { ethers } from 'ethers'
import { makeAutoObservable } from 'mobx'
import Web3Modal from 'web3modal'
//import WalletConnectProvider from '@walletconnect/web3-provider'

class ConnectionStore {
  rootStore: any
  accounts: any
  address: string = ''
  buttonLabel: string = ''
  isAuthenticated: boolean = false
  signer: any
  chainId: number = 0

  constructor(_rootStore?: any) {
    this.rootStore = _rootStore
    makeAutoObservable(this)
    this.address = ''
    this.buttonLabel = 'Connect to wallet'
    this.isAuthenticated = false
    this.chainId = 0
  }

  connectToWallet = async () => {
    if (window.ethereum) {
      // res[0] for fetching a first wallet
      window.ethereum
        .request({ method: 'eth_requestAccounts' })
        .then(() => this.accountChangeHandler())
    } else {
      alert('install metamask extension!!')
    }
  }

  accountChangeHandler = () => {
    const provider = new ethers.providers.Web3Provider(window.ethereum)
    const signer = provider.getSigner()

    signer.getAddress().then((address) => {
      this.address = address
      this.isAuthenticated = true
      this.signer = signer
    })

    signer.getChainId().then((chainId) => {
      this.chainId = chainId
    })
  }
}
export { ConnectionStore }
