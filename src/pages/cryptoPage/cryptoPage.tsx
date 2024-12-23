import { Page } from "@/components/Page";
import "./style.scss";
import { Card } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Typography } from "@/shared/ui/typography";
import { Stats } from "./components/Stats";
import { useParams } from "react-router-dom";
import { useEffect } from "react";

export interface IPropsCryptoData {
    name: string;
    leftName: string;
    rightName: string;
    leftVotesPercent: string;
    rightVotesPercent: string;
    time: string;
    bettingAddress: string;
}

export const CryptoPage = () => {

    const {id} = useParams();

    useEffect(() => {
        console.log(id)
    }, [id])
    
    return (
        <Page navBar={false}>
            <div className="cryptoCardPage">
                <Card className="cryptoCard" variant="full">
                    <div className="cryptoCard-header">
                        <Typography variant="h2">
                            Solana price
                        </Typography>
                        <Button className="cryptoCard-header__btn">
                            info
                        </Button>
                    </div>
                    <div className="cryptoCard-desc">
                        SOL
                        <span>|</span>
                        1H
                    </div>
                    <div className="cryptoCard-stats">
                        <Typography variant="h3">Ruffle</Typography>
                        <Stats />
                    </div>
                    <div className="cryptoCard-reward">
                        <span>Potential reward</span>
                        <span>0.18 SOL</span>
                    </div>
                    <div className="cryptoCard-btns">
                        <Button>GO UP</Button>
                        <Button>GO DOWN</Button>
                    </div>
                </Card>
            </div>
        </Page>
    )
}
