# Wallet adapter demo

A minimal React app that demonstrates the published
[`@solana/wallet-adapter`](https://www.npmjs.com/package/@solana/wallet-adapter)
package with web3.js v3. It connects on **Devnet**, shows the selected wallet,
account public key and supported transaction versions, and can request a
signature for a fixed demo message. It does not submit transactions.

## Run locally

Use Node `^22.22.2 || ^24.15.0 || >=26.0.0`, then run:

```sh
npm install
npm run dev
```

Open the Vite URL and connect a Wallet Standard wallet configured for Devnet.
Signing requires a wallet that supports `solana:signMessage`.

```sh
npm run build
```
