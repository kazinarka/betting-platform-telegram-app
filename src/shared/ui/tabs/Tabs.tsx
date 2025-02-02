import clsx from 'clsx';
import { type FC, type ReactNode, Fragment } from 'react';
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';

import './Tabs.scss';

interface TabsPropsBase {
	className?: string;
	tabListClassName?: string;
	tabHeader: string[];
}

interface TabsPropsWithContent extends TabsPropsBase {
	tabContent: ReactNode[];
}

interface TabsPropsWithChildren extends TabsPropsBase {
	children: ReactNode;
	onChange: (index: number) => void;
}

export type TabsProps = TabsPropsWithContent | TabsPropsWithChildren;

const isTabContentUsed = (props: TabsProps): props is TabsPropsWithContent => 'tabContent' in props;

const areChildrenUsed = (props: TabsProps): props is TabsPropsWithChildren => 'children' in props;

export const Tabs: FC<TabsProps> = (props) => {
	const { tabHeader, className, tabListClassName } = props;

	return (
		<TabGroup as="div" className={clsx('tabs', className)} onChange={areChildrenUsed(props) ? props.onChange : void 0}>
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
			{
				isTabContentUsed(props) && Array.isArray(props.tabContent) && Boolean(props.tabContent.length) && (
					<TabPanels>
						{
							props.tabContent.map((content, index) => (
								<TabPanel key={index}>
									{content}
								</TabPanel>
							))
						}
					</TabPanels>
				)
			}
			{
				areChildrenUsed(props) && <>{props.children}</>
			}
		</TabGroup>
	);
};