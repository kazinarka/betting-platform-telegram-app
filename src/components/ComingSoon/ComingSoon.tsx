import type { FC, ReactNode } from 'react';
import { Typography } from '@/shared/ui/typography';

import './ComingSoon.scss';

export interface ComingSoonProps {
	children: ReactNode;
}

export const ComingSoon: FC<ComingSoonProps> = ({ children }) => {
	return (
		<>
			<div className="b-coming-soon">
				<Typography style="h1">Comming soon</Typography>
			</div>
			{children}
		</>
	);
};
