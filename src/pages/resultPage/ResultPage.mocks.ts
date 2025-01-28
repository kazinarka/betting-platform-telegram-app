interface ResultPageData {
	title: string;
	imagePath: string;
	rateName: string;
	rate: string;
	table?: Array<Record<'title' | 'value', string>>
}

export const mapResultToData: Record<'won' | 'lost' | 'draw', ResultPageData> = {
	'won': {
		title: 'Won',
		imagePath: '/won.png',
		rateName: 'USA Presidential election',
		rate: '04.05',
		table: [
			{
				title: 'Order duration',
				value: '1H'
			},
			{
				title: 'Order time',
				value: '30.11.24'
			}
		]
	},
	'lost': {
		title: 'Lost',
		imagePath: '/loss.png',
		rateName: 'USA Presidential election',
		rate: '04.05',
		table: [
			{
				title: 'Order duration',
				value: '1H'
			},
			{
				title: 'Order time',
				value: '30.11.24'
			}
		]
	},
	'draw': {
		title: 'Draw',
		imagePath: '/draw.png',
		rateName: 'USA Presidential election',
		rate: '04.05',
		table: [
			{
				title: 'Your Guess',
				value: 'Trump'
			},
			{
				title: 'Order end',
				value: '04.12.24'
			},
			{
				title: 'Result',
				value: 'Neither'
			},
			{
				title: 'Order time',
				value: '30.11.24'
			}
		]
	}
};
