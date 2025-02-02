/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WALLET_PROVIDER_URL: string
	readonly VITE_MANAGER_PUBLIC_KEY: string
	readonly VITE_USDT_TOKEN: string
	readonly VITE_USDC_TOKEN: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
