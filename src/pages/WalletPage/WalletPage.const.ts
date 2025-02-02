type CurrencyData = {
	token: string | void;
	publicName: string;
	imagePath: string;
};

export const enum CurrencyTypes {
	USDT = 'USDT',
	USDC = 'USDC',
	SOL = 'SOL'
}

export const currenciesData: Record<CurrencyTypes, CurrencyData> = {
	[CurrencyTypes.USDT]: {
		token: import.meta.env.VITE_USDT_TOKEN,
		publicName: 'USDT',
		imagePath: '/currence/usdt.png'
	},
	[CurrencyTypes.USDC]: {
		token: import.meta.env.VITE_USDC_TOKEN,
		publicName: 'USDC',
		imagePath: '/currence/usdc.png'
	},
	[CurrencyTypes.SOL]: {
		token: void 0,
		publicName: 'Solana',
		imagePath: 'solana.png'
	}
};
