import type { FC } from 'react';
import { ComingSoon } from './ComingSoon';

export const withComingSoon = <T extends object>(BaseComponent: FC<T>): FC<T> => {
	return function EnhancedComponent(props: T) {
		return <ComingSoon><BaseComponent {...props} /></ComingSoon>;
	};
};
