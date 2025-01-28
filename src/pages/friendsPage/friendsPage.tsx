import { useEffect, useState } from 'react';
import { Typography } from '@/shared/ui/typography';
import { Card } from '@/shared/ui/card';
import { Page } from '@/components/Page';
import { Button } from '@/shared/ui/button';
import { Box } from '@/shared/ui/box';

import './FriendsPage.scss';

export const FriendsPage = () => {
	const [friends, setFriends] = useState([1, 2]);
	const isEmpty = friends.length <= 0;

	useEffect(() => {
		setTimeout(() => {
			setFriends([]);
		}, 5000);
	}, []);

	return (
		<Page>
			<div className="friends-page">
				<div className="friends-page__header">
					<Typography variant="h1">Friends</Typography>
					<Typography variant="p">Invite friends and get more DPS points</Typography>
				</div>
				<div className="container">
					<Box className="friends-page__box">
						<Typography variant="p">Gained rating points</Typography>
						<Typography variant="h1">00.00 SOL</Typography>
					</Box>
				</div>
				<Card strategy='max-height'>
					<div className="friends-page__card-inner">
						<Card.Header>
							<Typography variant="h3">Your referrals</Typography>
							<Button size="small" theme='tertiary'>Invite</Button>
						</Card.Header>
						{
							!isEmpty
								? (
									<div className="friends-page__list">
										{friends.map((_, index) => (
											<div className="friends-item" key={index}>
												<Typography className="friends-item__address">1Cd8nZHAYFH7ZG8aJ1wfhCXhHuxzeRtqoB</Typography>
												<div className="friends-item__points">+10.00 SOL</div>
											</div>
										))}
									</div>
								)
							: (
								<div className="empty">
									<img src="/gift.png" width={100} height={100} />

									<Typography variant="h3">
										Now your list is empty.
										<br />
										Invite friends and start earning.
									</Typography>
								</div>
							)
						}
					</div>
				</Card>
			</div>
		</Page>
	);
};