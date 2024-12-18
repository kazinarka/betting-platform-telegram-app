import { Page } from "@/components/Page";
import "./style.scss";
import { Typography } from "@/shared/ui/typography";
import { Card } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
export const WalletPage = () => {
    return (
        <Page>
            <div className="walletPage">
                <Typography variant="h1">Wallet</Typography>
                <div className="container">
                    <Card className="card--info" variant="primary" >
                        <Typography variant="p">Your Balance</Typography>
                        <Typography variant="h1">$ 00.00</Typography>
                        
                    </Card>
                </div>
            </div>
        </Page>
    )
}