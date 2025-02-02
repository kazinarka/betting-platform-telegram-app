import { Icon } from '@/shared/ui/icon';
import { useCallback, type FC } from 'react';

import './CopyButton.scss';

export interface CopyButtonProps {
	value: string;
}

export const CopyButton: FC<CopyButtonProps> = ({ value }) => {
	const handleClick = useCallback(async () => {
		try {
      await navigator.clipboard.writeText(value);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
	}, []);

	return (
		<button className="copy-button" onClick={handleClick}>
			<Icon src="/icons/copy.svg" size={24} />
		</button>
	);
};