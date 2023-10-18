# OKRx.app

This template should help get you started developing with Vue 3 in Vite.

## Recommended 
#### IDE Setup
[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

#### Operating System
Windows

## Project Setup

Clone the repo
```sh
#replace the {name} text to your username in bitbucket
git clone https://{name}@bitbucket.org/go-va_dev/okrxappfrontend.git
```

Go to directory
```sh
cd okrxappfrontend
```

Create `.env` file from `.env.example`
```bash
copy .env.example .env
```

Install libraries

```sh
npm install
```

### Custom Domain Name
Update your host file located in `C:\Windows\System32\drivers\etc\hosts` to include the following lines:
```
	127.0.0.7       okrxapp.test
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Access the App
To Access the app, open your browser and navigate to `http://okrxapp.test`

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Run End-to-End Tests with [Cypress](https://www.cypress.io/)

```sh
npm run test:e2e:dev
```

This runs the end-to-end tests against the Vite development server.
It is much faster than the production build.

But it's still recommended to test the production build with `test:e2e` before deploying (e.g. in CI environments):

```sh
npm run build
npm run test:e2e
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```


## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin) to make the TypeScript language service aware of `.vue` types.

If the standalone TypeScript plugin doesn't feel fast enough to you, Volar has also implemented a [Take Over Mode](https://github.com/johnsoncodehk/volar/discussions/471#discussioncomment-1361669) that is more performant. You can enable it by the following steps:

1. Disable the built-in TypeScript Extension
    1) Run `Extensions: Show Built-in Extensions` from VSCode's command palette
    2) Find `TypeScript and JavaScript Language Features`, right click and select `Disable (Workspace)`
2. Reload the VSCode window by running `Developer: Reload Window` from the command palette.

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Troubleshooting

#### There's an error in font-awesome when running npm install

Run this command. Ask Uelmar for the token and replace the token string
```
npm config set "@fortawesome:registry" https://npm.fontawesome.com/
npm config set "//npm.fontawesome.com/:_authToken" token
```