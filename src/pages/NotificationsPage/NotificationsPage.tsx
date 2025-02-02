import { useEffect, useRef, useState } from 'react';
import { Page } from '@/components/Page';
import { Typography } from '@/shared/ui/typography';
import { Notification, NotificationProps, NotificationType } from './components/Notification';
import { Card } from '@/shared/ui/card';

import './NotificationsPage.scss';

const mocks: NotificationProps[] = [
	{
		title: 'Presidential election',
		content: 'Ruffle Ended! Check the results',
		type: NotificationType.POLITICS
	},
	{
		title: 'Solana price',
		content: 'Ruffle Ended! Check the results',
		type: NotificationType.CRYPTO,
		isFresh: true
	}
];

export const NotificationsPage = () => {
	const [notifications, setNotifications] = useState<NotificationProps[]>([mocks[0]]);
	const timeout = useRef<ReturnType<typeof setTimeout>>();

	useEffect(() => {
		if (timeout.current) {
			return;
		}

		timeout.current = setTimeout(() => {
			setNotifications((prev) => [mocks[1], ...prev]);
		}, 3000);
	}, []);

	return (
		<Page>
			<div className="notifications-page">
				<Typography className="notifications-page__title" variant="h1">Notifications</Typography>

				<Card strategy="max-height">
					<div className="notifications-page__list">
						{
							notifications.map((notification, index) => (
								<Notification key={index} {...notification} />
							))
						}
					</div>
				</Card>
			</div>
		</Page>
	);
};
