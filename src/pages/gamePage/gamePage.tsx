import { Page } from "@/components/Page";
import "./style.scss";
import { Tabs } from "@/shared/ui/tabs";
import { CryptoContent } from "./components/cryptoContent";
import { SportContent } from "./components/sportContent";
import { PoliticsContent } from "./components/politicsContent";

const tabHeader = ["Crypto", "Sport", "Politics"]

export const GamePage = () => {
    return (
        <Page>
            <Tabs 
                className="gameTabs"
                tabHeader={tabHeader}
                tabContent={[<CryptoContent key="1" />, <SportContent key="2" />, <PoliticsContent key="3" />]}
            />
        </Page>
    )
}