import clsx from 'clsx';
import { NavLink } from 'react-router-dom';
import { Icon } from '@/shared/ui/icon';
import { menuData } from './const';

import './NavBar.scss';

export const NavBar = () => {
	const renderIcon = (name: string, isActive: boolean, ) => {
		const ACTIVE_COLOR = '#FFFFFF';
		const INACTIVE_COLOR = '#8E8E93';

		const props = {
			[name === 'tasks' || name === 'wallet' ? 'stroke' : 'fill']: isActive ? ACTIVE_COLOR : INACTIVE_COLOR
		};

		return (
			<Icon
				className="navbar__link-icon"
				size={30}
				src={`/menu/${name}.svg`}
				{...props}
			/>
		);
	};

	return (
		<nav className="navbar">
			{menuData.map((item, index) => (
				<NavLink 
					className={'navbar__link'}
					to={item.link} 
					key={index}
				>
					{({ isActive }) => (
						<>
							{renderIcon(item.icon, isActive)}
							<span className={clsx('navbar__link-text', isActive && 'navbar__link-text--active')}>{item.name}</span>
						</>
					)}
				</NavLink>
			))}
		</nav>
	);
};