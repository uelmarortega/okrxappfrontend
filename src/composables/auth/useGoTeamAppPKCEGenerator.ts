import axios from 'axios'
import Cookies from 'js-cookie'
// @ts-ignore
import crypto from 'crypto-js'
import useRandomStringGenerator from '../utils/useRandomStringGenerator'

export default function useGoTeamAppPKCEGenerator() {
  function generateRedirectURL(prompt_login: boolean = false) {
    const state = useRandomStringGenerator().createRandomString(40)
    const code_verifier = useRandomStringGenerator().createRandomString(128)
    const code_challenge = crypto
      .SHA256(code_verifier)
      .toString(crypto.enc.Base64)
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '')

    Cookies.set('code_verifier', code_verifier)
    Cookies.set('state', state)

    const url = new URL(import.meta.env.VITE_GOTEAMAPP_BACKEND_URL + '/oauth/authorize')

    url.searchParams.append('code_challenge', code_challenge)
    url.searchParams.append('code_challenge_method', 'S256')
    url.searchParams.append('client_id', import.meta.env.VITE_GOTEAMAPP_PASSPORT_CLIENT_ID)
    url.searchParams.append('redirect_uri', import.meta.env.VITE_APP_URL.replace('https', import.meta.env.VITE_ENV === 'production' ? 'https' : 'http') + '/auth/callback')
    url.searchParams.append('response_type', 'code')
    url.searchParams.append('state', state)

    if (prompt_login) {
      url.searchParams.append('prompt', 'login')
    }

    return {
      state,
      code_verifier,
      code_challenge,
      url
    }
  }

  function convertAuthorizationCode(code: string, state: string) {
    if (state !== Cookies.get('state')) {
      throw new Error('Invalid state')
    }

    const code_verifier = Cookies.get('code_verifier')

    return new Promise((resolve, reject) => {
      axios
        .post(import.meta.env.VITE_GOTEAMAPP_BACKEND_URL + '/oauth/token', {
          code,
          code_verifier,
          grant_type: 'authorization_code',
          client_id: import.meta.env.VITE_GOTEAMAPP_PASSPORT_CLIENT_ID,
          redirect_uri: import.meta.env.VITE_APP_URL.replace('https', import.meta.env.VITE_ENV === 'production' ? 'https' : 'http') + '/auth/callback'
        })
        .then(async (response) => {
          window.localStorage.setItem('goteam_token', response.data.access_token)
          resolve(validateGoTeamAccessToken(response.data.access_token))
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  /**
   * Request Access Token
   * We will use GoTeam access token to verify if the user is authenticated in GoTeamApp.
   * Once verified by OKRx.app backend, it will issue an access token for OKRx.app
   */
  function validateGoTeamAccessToken(token: string) {
    return new Promise((resolve, reject) => {
      axios
        .get(import.meta.env.VITE_BACKEND_URL + '/api/validate_goteamapp_login', {
          params: { auth_token_name: 'goteam-desktop' },
          headers: {
            'GoteamApp-Authorization': token
          }
        })
        .then(({ data }) => {
          resolve(data)
        })
        .catch(reject)
    })
  }

  return {
    generateRedirectURL,
    convertAuthorizationCode
  }
}
