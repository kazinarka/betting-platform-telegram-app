import clsx from 'clsx';
import { type FC, Fragment } from 'react';
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';

import './Tabs.scss';

interface IPropsTabs {
	className?: string;
	tabListClassName?: string;
	tabHeader: string[];
	tabContent: React.ReactNode[];
}

export const Tabs: FC<IPropsTabs> = ({
	className,
	tabListClassName,
	tabHeader,
	tabContent
}) => {
	return (
		<TabGroup as="div" className={clsx('tabs', className)}>
			<TabList className={clsx('tabs__list', tabListClassName)}>
				{
					tabHeader.map((item, index) => (
						<Tab as={Fragment} key={index}>
							{({ selected }) => (
								<button
									className={clsx('tabs__button', {
										'tabs__button--selected': selected
									})}
								>
									{item}
								</button>
							)}
						</Tab>
					))
				}
			</TabList>
			<TabPanels>
				{
					tabContent.map((content, index) => (
						<TabPanel key={index}>
							{content}
						</TabPanel>
					))
				}
			</TabPanels>
		</TabGroup>
	);
};