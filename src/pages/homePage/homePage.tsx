import { Typography } from "@/shared/ui/typography";
import "./style.scss";
import { Card } from "@/shared/ui/card";
import { Page } from "@/components/Page";
import { Button } from "@/shared/ui/button";
import { OrderCard } from "@/features/orderCard";
import { IPropsData } from "@/features/orderCard/orderCard";
import { useState } from "react";
import Modal from 'react-modal';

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
    const [modalFees, setModalFees] = useState(false);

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
                        <Button onClick={() => setModalFees(true)}>Fees</Button>
                    </div>
                    <div className="order-list">
                        <OrderCard
                            data={order}
                        />
                    </div>
                </Card>
            </div>
            <Modal
                className="homePage__modal"
                isOpen={modalFees}
                onRequestClose={() => setModalFees(false)}
                overlayClassName="modal-overlay"
            >
                <div className="homePage__modal-close" onClick={() => setModalFees(false)}>
                    <svg width="13" height="22" viewBox="0 0 13 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 2L2 11L11 20" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <div className="homePage__modal-header">
                    <span>Fees</span>
                </div>
                <div className="homePage__modal-content">
                    <div className="homePage__modal-content__row">
                        <div className="homePage__modal-content__row-title"><span>Platform fee:</span> 00.00%</div>
                        <div className="homePage__modal-content__row-desc">Percentage of the rate</div>
                    </div>
                    <div className="homePage__modal-content__row">
                        <div className="homePage__modal-content__row-title"><span>Platform fee:</span> 00.00%</div>
                        <div className="homePage__modal-content__row-desc">Percentage of the platforms commission</div>
                    </div>
                    <div className="homePage__modal-content__row">
                        <div className="homePage__modal-content__row-title"><span>Manager fee:</span> 00.00%</div>
                        <div className="homePage__modal-content__row-desc">The percentage of the rate after deducting the platform commission</div>
                    </div>
                </div>
            </Modal>
        </Page>
    )
}