import {
  ConnectionProvider,
  WalletModalProvider,
  WalletMultiButton,
  WalletProvider,
  useWallet,
} from '@solana/wallet-adapter';
import { clusterApiUrl } from '@solana/web3.js';
import { useCallback, useState } from 'react';

const endpoint = clusterApiUrl('devnet');

export default function App() {
  const handleWalletError = useCallback((error: Error) => {
    console.error('Wallet operation failed:', error);
  }, []);

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider chain="solana:devnet" onError={handleWalletError}>
        <WalletModalProvider>
          <WalletPanel />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

function WalletPanel() {
  const {
    connected,
    publicKey,
    selectedWallet,
    signMessage,
    status,
    supportedTransactionVersions,
  } = useWallet();
  const [signature, setSignature] = useState<string>();
  const [messageError, setMessageError] = useState<string>();

  const handleSignMessage = async () => {
    if (!signMessage) return;

    setMessageError(undefined);
    setSignature(undefined);
    try {
      const signed = await signMessage(
        new TextEncoder().encode('Hello from the 1WIN Solana devnet demo'),
      );
      setSignature(toBase64(signed));
    } catch (error) {
      setMessageError(
        error instanceof Error ? error.message : 'Message signing failed.',
      );
    }
  };

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">1WIN · SOLANA DEVNET</p>
        <h1>Wallet adapter demo</h1>
        <p className="intro">
          Connect a Wallet Standard wallet, inspect its account, and optionally
          sign a message. This demo does not submit transactions.
        </p>
        <WalletMultiButton />
      </header>

      <section className="card" aria-live="polite">
        <div className="card-heading">
          <h2>Connection</h2>
          <span className={`status status-${status}`}>{status}</span>
        </div>
        {connected && publicKey ? (
          <dl>
            <div>
              <dt>Wallet</dt>
              <dd>{selectedWallet?.adapter.name ?? 'Connected wallet'}</dd>
            </div>
            <div>
              <dt>Public key</dt>
              <dd className="address">{publicKey.toBase58()}</dd>
            </div>
            <div>
              <dt>Supported transaction versions</dt>
              <dd>
                {supportedTransactionVersions
                  ? [...supportedTransactionVersions].join(', ') || 'None'
                  : 'Unavailable'}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="muted">Connect a wallet to view its account details.</p>
        )}
      </section>

      <section className="card">
        <h2>Sign a message</h2>
        <p className="muted">
          Signs a fixed demo message locally through the connected wallet.
        </p>
        <button
          className="action-button"
          disabled={!connected || !signMessage}
          onClick={handleSignMessage}
          type="button"
        >
          Sign demo message
        </button>
        {signature && (
          <p className="result">
            Signature (base64): <code>{signature}</code>
          </p>
        )}
        {messageError && (
          <p className="error" role="alert">
            {messageError}
          </p>
        )}
      </section>
    </main>
  );
}

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}
