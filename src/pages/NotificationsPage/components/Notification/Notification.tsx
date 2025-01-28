import clsx from "clsx";
import type { FC } from "react";
import { Typography } from '@/shared/ui/typography';

import './Notification.scss';

export const enum NotificationType {
	POLITICS,
	SPORT,
	CRYPTO
}

export interface NotificationProps {
	title: string;
	content: string;
	type: NotificationType;
	isFresh?: boolean;
}

const typeToIconMap: Record<NotificationType, string> = {
	[NotificationType.CRYPTO]: "/chart.png",
	[NotificationType.POLITICS]: "/megaphone.png",
	[NotificationType.SPORT]: "/ball.png"
};

export const Notification: FC<NotificationProps> = ({ title, content, type, isFresh }) => {
	return (
		<section className={clsx("notification", isFresh && "notification--fresh")}>
			<img className="notification__icon" src={typeToIconMap[type]} />
			<div className="notification__inner">
				<Typography>{title}</Typography>
				<Typography className="notification__content">{content}</Typography>
			</div>
		</section>
	);
};
