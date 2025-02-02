import clsx from 'clsx';
import type { FC } from 'react';
import { Icon } from '../icon';

import './Spinner.scss';

export const Spinner: FC<{ className?: string }> = ({ className }) => {
	return <Icon className={clsx(className, 'b-spinner')} src='/spinner.svg' size={40} />;
};
