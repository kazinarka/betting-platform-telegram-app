import clsx from 'clsx';
import type { FC } from 'react';

import './Wallet.scss';

export interface WalletProps {
	imagePath: string;
	publicName: string;
	balance: string;
	className?: string;
}

const WalletBase: FC<WalletProps> = ({ imagePath, publicName, balance, className }) => (
	<div className={clsx(className, 'b-wallet')}>
		<div className="b-wallet__img">
			<img src={imagePath} />
		</div>
		<div className="b-wallet__title">{publicName}</div>
		<div className="b-wallet__balance">{balance}</div>
	</div>
);

const WalletSkeleton: FC<{ className?: string }> = ({ className }) => (
	<div className={clsx(className, 'b-wallet-skeleton')}>
		<div className='b-wallet-skeleton__image' />
		<div className='b-wallet-skeleton__title' />
		<div className='b-wallet-skeleton__balance' />
	</div>
);

const Wallet = Object.assign(WalletBase, {
	Skeleton: WalletSkeleton
});

export { Wallet };