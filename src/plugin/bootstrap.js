import Pusher from 'pusher-js'
import InitializeLaravelEcho from '../lib/InitializeLaravelEcho'
import Form from 'vform'

window.Pusher = Pusher
window.Form = Form

InitializeLaravelEcho()
