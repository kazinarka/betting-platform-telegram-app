import clsx from 'clsx';
import { useParams } from 'react-router-dom';
import { Page } from '@/components/Page';
import { Typography } from '@/shared/ui/typography';
import { Button } from '@/shared/ui/button';
import { mapResultToData } from './ResultPage.mocks';

import './ResultPage.scss';

export const ResultPage = () => {
	const params = useParams<{id: 'won' | 'lost' | 'draw'}>();

	if (params.id == null) {
		return null;
	}

	const data = mapResultToData[params.id];
	const isLost = params.id === 'lost';

	const renderRate = (id: 'won' | 'lost' | 'draw') => {
		if (id === 'draw') {
			return (
				<div className="result-page__rate">
					{data.rateName}
					<div>|</div>
					<span>{data.rate}</span>
				</div>
			);
		}

		return (
			<div className="result-page__rate">
				SOL
				<div>|</div>
				<span>UP</span>
				<div>|</div>
				1H
			</div>
		);
	};

	return (
		<Page hasNavBar={false}>
			<div className={
				clsx('result-page', {
					'result-page--won': params.id === 'won',
					'result-page--lost': params.id === 'lost',
					'result-page--draw': params.id === 'draw'
				})}>
				<div className="result-page__header">
					{
						renderRate(params.id)
					}
					<Typography className='result-page__result' variant="h1">
						{data.title}
					</Typography>
					<img className="result-page__image" src={data.imagePath} />
				</div>
				{
					!isLost && (
						<div className="result-page__won">
							You won <span>00.0012 SOL</span>
						</div>
					)
				}
				<div className={clsx(
					'result-page__table',
					{
						'result-page__table--single-line': data.table?.length && data.table?.length <= 2
					}
				)}>
					{
						data.table?.map((row, index) => (
							<div key={index} className="result-page__table-block">
								<div className="result-page__table-block-title">{row.title}:</div>
								<div className="result-page__table-block-desc">{row.value}</div>
							</div>
						))
					}
				</div>
				<div className="result-page__actions">
					{
						isLost
							? <Button theme='primary'>Try again!</Button>
							: <Button theme='primary'>CLAIM!</Button>
					}
					<Button theme='secondary'>LEAVE</Button>
				</div>
			</div>
		</Page>
	);
};
