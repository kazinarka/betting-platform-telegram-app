export const formatTime = (days: number, hours: number, minutes: number) => {
	return [
		`${days.toString().padStart(2, '0')}d`,
		`${hours.toString().padStart(2, '0')}h`,
		`${minutes.toString().padStart(2, '0')}m`
	].join(' ');
};

export const getTimeComponents = (timestamp: number) => {
	const MS_IN_MINUTE = 60 * 1000;
	const MS_IN_HOUR = 60 * MS_IN_MINUTE;
	const MS_IN_DAY = 24 * MS_IN_HOUR;

	const days = Math.floor(timestamp / MS_IN_DAY);
	const hours = Math.floor((timestamp % MS_IN_DAY) / MS_IN_HOUR);
	const minutes = Math.floor((timestamp % MS_IN_HOUR) / MS_IN_MINUTE);

	return { days, hours, minutes };
};
