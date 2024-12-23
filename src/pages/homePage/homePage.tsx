import { Typography } from "@/shared/ui/typography";
import "./style.scss";
import { Card } from "@/shared/ui/card";
import { Page } from "@/components/Page";
import { Button } from "@/shared/ui/button";
import { OrderCard } from "@/features/orderCard";
import { IPropsData } from "@/features/orderCard/orderCard";
import {useEffect, useRef, useState} from "react";
import Modal from 'react-modal';
import {useWallet} from "@/contexts/WalletContext";
import { useNavigate } from "react-router-dom";
import { web3 } from "@coral-xyz/anchor";
import { getTokenSymbol } from "@/sdk";

export const HomePage = () => {
    const [modalFees, setModalFees] = useState(false);
    const { provider, client } = useWallet();
    const navigate = useNavigate();
    const hasFetched = useRef(false);
    const [totalBettings, setTotalBettings] = useState<number>(0);
    const [balance, setBalance] = useState<number>(0);
    const [orders, setOrders] = useState<IPropsData[]>([]);
    const [platformFee, setPlatformFee] = useState<number>(0);
    const [referralFee, setReferralFee] = useState<number>(0);
    const [currentTime, setCurrentTime] = useState<number>(0);

    const fetchData = async () => {
        try {
            const bets = await client.fetchBetsByWalletSortedRecent(provider.wallet.publicKey, new web3.PublicKey('4kMtMnYWFbsMc7M3jcdnfCceHaiXmrqaMz2QZQAmn88i'), true)
            const balance = await client.fetchBalance()
            const config = await client.findConfig()
            setPlatformFee(config.platformFee / 10)
            setReferralFee(config.referralFee / 10)
            setBalance(Number(balance.toFixed(2)))
            setTotalBettings((await client.findBettingsFiltered(new web3.PublicKey('4kMtMnYWFbsMc7M3jcdnfCceHaiXmrqaMz2QZQAmn88i'))).length)
            const orders = await Promise.all(bets.map(async bet => {
                const token = bet.account.token == null ? undefined : bet.account.token
                const symbol = await getTokenSymbol(provider.connection.rpcEndpoint, token)
                const betting = await client.fetchBetting(bet.account.betting)

                const result = JSON.stringify(betting.result)
                let resultIndex
                if (result.includes('left')) {
                    resultIndex = 1
                } else if (result.includes('right')) {
                    resultIndex = 2
                } else if (result.includes('draw')) {
                    resultIndex = 3
                } else {
                    resultIndex = 0
                }

                let resultFormatted
                if (resultIndex == bet.account.choice) {
                    resultFormatted = 'Won'
                } else if (resultIndex == 0) {
                    resultFormatted = 'In Progress'
                } else if (resultIndex == 3) {
                    resultFormatted = 'Draw'
                } else {
                    resultFormatted = 'Lost'
                }

                let formattedChoice
                if (bet.account.choice == 1) {
                    formattedChoice = betting.leftOption
                } else {
                    formattedChoice = betting.rightOption
                }

                const currentTime = Date.now()
                const startDate = (new Date(Number(betting.startTime) * 1000)).getTime()
                const endDate = (new Date(Number(betting.endTime) * 1000)).getTime()
                const timeLeft = endDate - currentTime
                const bettingTime = endDate - startDate

                const hours = Math.floor(timeLeft / (1000 * 60 * 60));
                const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

                const formattedTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

                const bettinHhours = Math.floor(bettingTime / (1000 * 60 * 60));
                const bettingMinutes = Math.floor((bettingTime % (1000 * 60 * 60)) / (1000 * 60));

                const formattedBettingTime = `${bettinHhours.toString().padStart(2, '0')}:${bettingMinutes.toString().padStart(2, '0')}`;

                return {
                    currency: symbol,
                    coll: formattedChoice,
                    time: formattedBettingTime,
                    content: formattedTime,
                    value: timeLeft,
                    result: resultFormatted
                }
            }))
            setOrders(orders)
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        const timePassed = Date.now() - currentTime
        if (timePassed > 0) {
            setCurrentTime(Date.now())
            setOrders(orders.map(order => {
                order.value -= timePassed
                const hours = Math.floor(order.value / (1000 * 60 * 60));
                const minutes = Math.floor((order.value % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((order.value % (1000 * 60)) / 1000);

                order.content = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

                return order
            }))
        }
        if (navigate) {
            if (hasFetched.current) return;
            hasFetched.current = true;
            fetchData();
        }
    }, [navigate, currentTime]);

    return (
        <Page>
            <div className="homePage">
                <Typography variant="h3">Your Balance</Typography>
                <Typography variant="h1">
                    <img src="/solana.png" />
                    {balance + ' SOL'}
                </Typography>
                <Card variant="primary" className="homePage-total">
                    <Typography variant="h3">Total Ruffles:</Typography>
                    <Typography variant="h1">{totalBettings}</Typography>
                </Card>
                <Card variant="full" className="homePage-full">
                    <div className="card__header">
                        <Typography variant="h3">Your orders</Typography>
                        <Button onClick={() => setModalFees(true)}>Fees</Button>
                    </div>
                    <div className="order-list">
                        <OrderCard
                            data={orders}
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
                        <div className="homePage__modal-content__row-title"><span>Platform fee:</span> {platformFee}%</div>
                        <div className="homePage__modal-content__row-desc">Percentage of the rate that goes to platform wallet</div>
                    </div>
                    <div className="homePage__modal-content__row">
                        <div className="homePage__modal-content__row-title"><span>Referral fee:</span> {referralFee}%</div>
                        <div className="homePage__modal-content__row-desc">Percentage of the platform fee that goes to referral wallet</div>
                    </div>
                </div>
            </Modal>
        </Page>
    )
}
