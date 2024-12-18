import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import "./Tabs.scss";
import { Fragment } from "react";
import clsx from "clsx";

interface IPropsTabs {
    className?: string;
    tabHeader: string[];
    tabContent: React.ReactNode[];
}

export const Tabs = ({
    className,
    tabHeader,
    tabContent
}:IPropsTabs) => {
    return (
        <TabGroup as="div" className={clsx("tabs", className)}>
            <TabList className="tabs__list">
                {tabHeader.map((item, index) => (
                    <Tab as={Fragment} key={index}>
                        {({ selected }) => (
                            <button
                                className={clsx("tabs__button", {
                                    "tabs__button--selected": selected
                                })}
                            >
                                {item}
                            </button>
                        )}
                    </Tab>
                ))}
            </TabList>
            <TabPanels className="tabs__panels">
                {tabContent.map((content, index) => (
                    <TabPanel key={index} className="tabs__panel">
                        {content}
                    </TabPanel>
                ))}
            </TabPanels>
        </TabGroup>
    )
}