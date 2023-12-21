import { defineStore } from 'pinia'
import axios from 'axios'
import { userStore } from './user'
import Cookies from 'js-cookie'

export const authStore = defineStore({
  id: 'auth',
  state: () => ({
    user_id: window.localStorage.getItem('user_id')
      ? parseInt(window.localStorage.getItem('user_id') || '0')
      : null,
    token: window.localStorage.getItem('token')
      ? JSON.parse(window.localStorage.getItem('token') || '{}').access_token
      : null,
    current_organization_uuid: '',
    authentications: window.localStorage.getItem('authentications')
      ? JSON.parse(window.localStorage.getItem('authentications') || '[]')
      : [],
    roles: []
  }),
  getters: {
    user: (state) => userStore().entries.find((i) => i.user_id == state.user_id),
    check() {
      return this.user
    },
    currentOrganization() {
      // @ts-ignore
      return this.user?.organizations.find((i: any) => i.uuid == this.current_organization_uuid)
    },
    isCurrentOrganizationGoTeam() {
      // @ts-ignore
      return this.currentOrganization.organization_id === 1
    },
    authenticatedAccounts(): any[] {
      return userStore().entries.filter((i: { [x: string]: any }) =>
        this.authentications.find((account: { user_id: number }) => account.user_id == i.user_id)
      )
    }
  },
  actions: {
    getRedirectUrl() {
      return axios.get(import.meta.env.VITE_BACKEND_URL + '/auth/redirect', {
        params: {
          client_id: import.meta.env.VITE_PASSPORT_CLIENT_ID,
          redirect_uri: import.meta.env.VITE_APP_URL+'/auth/callback'
        }
      })
    },
    convertAuthCodeToToken(code: string, code_verifier: string) {
      return new Promise((resolve, reject) => {
        axios
          .post(import.meta.env.VITE_BACKEND_URL + '/oauth/token', {
            code,
            code_verifier,
            grant_type: 'authorization_code',
            client_id: import.meta.env.VITE_PASSPORT_CLIENT_ID,
            redirect_uri: `${import.meta.env.VITE_APP_URL}/auth/callback`
          })
          .then(async (response) => {
            const result: any = await this.fetchUser(response.data.access_token)

            if (
              this.authentications.find(
                (account: { user_id: number }) => account.user_id == result.data.user_id
              )
            ) {
              axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/logout`,
                {},
                {
                  headers: {
                    Authorization: `Bearer ${response.data.access_token}`
                  }
                }
              )
            } else {
              this.setToken({
                ...response.data,
                user_id: result.data.user_id,
                token_id: result.token_id
              })
              this.addAuthentication({
                ...response.data,
                user_id: result.data.user_id,
                token_id: result.token_id
              })
            }
            resolve(response.data)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /**
     * Store the auth token in the local storage
     */
    setToken(data: any) {
      this.token = data.access_token
      window.localStorage.setItem('token', JSON.stringify(data))
    },
    switchAccount(user_id: number) {
      const account = this.authentications.find(
        (account: { user_id: number }) => account.user_id == user_id
      )

      if (account) {
        this.setAuth(account)
        this.setToken(account)
      }
    },
    /**
     * Add Auth to the store
     * @param data
     */
    addAuthentication(data: any) {
      this.authentications.push(data)

      // update logged in accounts in local storage
      window.localStorage.setItem('authentications', JSON.stringify(this.authentications))
    },
    /**
     * Fetch User Data with optional token
     */
    fetchUser(token?: string, set_auth = true) {
      return new Promise((resolve) => {
        const options = { headers: {} }

        if (token) {
          options.headers = {
            Authorization: `Bearer ${token}`
          }
        }

        axios.get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/user`, options).then(({ data }) => {
          if (set_auth) {
            this.setAuth(data.data)
          }
          userStore().insert(data.data)
          resolve(data)
        })
      })
    },
    /**
     * Set Current Authenticated User
     */
    setAuth(user: { user_id: number }) {
      this.user_id = user.user_id
      window.localStorage.setItem('user_id', user.user_id.toString())
    },
    /**
     * Fetch All Login Accounts
     */
    fetchAccounts() {
      return Promise.all(
        this.authentications.map((account: { [x: string]: any }) =>
          this.fetchUser(account.access_token, false)
        )
      )
    },
    revokeToken(user_id?: number) {
      if (user_id) {
        this.authentications = this.authentications.filter(
          (account: { user_id: number }) => account.user_id !== user_id
        )

        // update logged in accounts in local storage
        window.localStorage.setItem('authentications', JSON.stringify(this.authentications))

        if (this.user_id == user_id && this.authentications.length > 0) {
          // set new user id
          this.setAuth(this.authentications[0])
          this.setToken(this.authentications[0])

          return true
        }
      }

      // remove auth from local storage
      this.token = null
      this.user_id = null

      window.localStorage.removeItem('user_id')
      window.localStorage.removeItem('auth')
      window.localStorage.removeItem('authentications')
    },
    setCurrentOrganizationUuid(uuid: string) {
      this.current_organization_uuid = uuid
      Cookies.set('current_organization_uuid', uuid)
    },
    logout() {
      return new Promise((resolve) => {
        axios
          .post(`${import.meta.env.VITE_BACKEND_URL}/api/logout`, {
            token_ids: this.authentications.map((account: { token_id: any }) => account.token_id)
          })
          .then(() => {
            this.revokeToken()
            resolve(true)
          })
      })
    },

    /**
     * Get User Roles
     */
    getUserRoles() {
      return new Promise((resolve) => {
        axios.get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/user/roles`).then(({ data }) => {
          this.roles = data.data
          resolve(data)
        })
      })
    }
  }
})
