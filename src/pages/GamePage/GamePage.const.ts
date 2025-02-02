export const enum TabsTypes {
	FINANCE = 'Finance',
	SPORT = 'Sport',
	EVENTS = 'Events'
}

export const tabHeader = [TabsTypes.FINANCE, TabsTypes.SPORT, TabsTypes.EVENTS];

export const tabToQueryKeyMap: Record<TabsTypes, string> = {
	[TabsTypes.FINANCE]: 'Crypto',
	[TabsTypes.SPORT]: 'Sport',
	[TabsTypes.EVENTS]: 'Events'
};

export const tabToImageMap: Record<TabsTypes, string> = {
	[TabsTypes.FINANCE]: '/chart.png',
	[TabsTypes.SPORT]: '/ball.png',
	[TabsTypes.EVENTS]: '/megaphone.png'
};
