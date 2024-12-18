import { Typography } from "@/shared/ui/typography";
import "./style.scss";
import { Card } from "@/shared/ui/card";
import { Page } from "@/components/Page";
import { Button } from "@/shared/ui/button";
import { OrderCard } from "@/features/orderCard";
import { IPropsData } from "@/features/orderCard/orderCard";

const order: IPropsData[] = [
    {
        currency: "SOL",
        coll: "UP",
        time: "1H",
        content: "00:01:12:42",
        result: "inProcess"
    },
    {
        currency: "SOL",
        coll: "UP",
        time: "1H",
        content: "00:01:12:42",
        result: "loss"
    },
    {
        currency: "SOL",
        coll: "UP",
        time: "1H",
        content: "00:01:12:42",
        result: "won"
    }
]

export const HomePage = () => {
    return (
        <Page>
            <div className="homePage">
                <Typography variant="h3">Your Balance</Typography>
                <Typography variant="h1">
                    <img src="/solana.png" />
                    6.15 SOL
                </Typography>
                <Card variant="primary" className="homePage-total">
                    <Typography variant="h3">Total Ruffles:</Typography>
                    <Typography variant="h1">51</Typography>
                </Card>
                <Card variant="full" className="homePage-full">
                    <div className="card__header">
                        <Typography variant="h3">Your orders</Typography>
                        <Button>Fees</Button>
                    </div>
                    <div className="order-list">
                        <OrderCard
                            data={order}
                        />
                    </div>
                </Card>
            </div>
        </Page>
    )
}