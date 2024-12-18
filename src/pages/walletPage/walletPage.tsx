import { Page } from "@/components/Page";
import "./style.scss";
import { Typography } from "@/shared/ui/typography";
import { Card } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import Modal from 'react-modal';
import { useState } from "react";
import { Input } from "@/shared/ui/input";
import { Form } from "@/shared/ui/form";

export const WalletPage = () => {
    const [modalDepositIsOpen, setDepositIsOpen] = useState(false);
    const [modalWithdrawIsOpen, setWithdrawIsOpen] = useState(false);

    return (
        <Page>
            <div className="walletPage">
                <Typography variant="h1">Wallet</Typography>
                <div className="container">
                    <Card className="card--info" variant="primary" >
                        <Typography variant="p">Your Balance</Typography>
                        <Typography variant="h1">$ 00.00</Typography>
                        <div className="card--info__btns">
                            <Button onClick={() => setDepositIsOpen(true)}>Deposit</Button>
                            <Button onClick={() => setWithdrawIsOpen(true)}>Withdraw</Button>
                        </div>
                    </Card>
                </div>
                <Card variant="full" className="cardListWallet">
                    <div className="wallet-list">
                        <div className="wallet-item">
                            <div className="wallet-item__img">
                                <img src="/currence/usdt.png" />
                            </div>
                            <div className="wallet-item__title">USDT</div>
                            <div className="wallet-item__balance">00.00 USDT</div>
                        </div>
                        <div className="wallet-item">
                            <div className="wallet-item__img">
                                <img src="/currence/usdc.png" />
                            </div>
                            <div className="wallet-item__title">USDC</div>
                            <div className="wallet-item__balance">00.00 USDC</div>
                        </div>
                        <div className="wallet-item">
                            <div className="wallet-item__img">
                                <img src="solana.png" />
                            </div>
                            <div className="wallet-item__title">Solana</div>
                            <div className="wallet-item__balance">00.00 SOL</div>
                        </div>
                    </div>
                    <Button className="linkWallet">Link wallet</Button>
                </Card>
            </div>
            <Modal
                className="walletPage__modal"
                isOpen={modalDepositIsOpen}
                onRequestClose={() => setDepositIsOpen(false)}
                overlayClassName="modal-overlay"
            >
                <Form
                    onSubmit={() => {}}
                >
                    <div className="walletPage__modal-header">Prediction: <span>GO UP</span></div>
                    <div className="walletPage__modal-form">
                        <div className="walletPage__modal-form__title">Amount in SOL:</div>
                        <div className="walletPage__modal-form__input">
                            <Input 
                                name="amount"
                                type="text"
                                placeholder="min: 00.001"
                            />
                        </div>
                    </div>
                    <div className="walletPage__modal-reward">
                        <div className="walletPage__modal-reward__title">Potential reward</div>
                        <div className="walletPage__modal-reward__count">0.18 SOL</div>
                    </div>
                    <div className="walletPage__modal-button">
                        <Button type="submit">
                            BET
                        </Button>
                    </div>
                </Form>
            </Modal>
            <Modal
                className="walletPage__modal"
                isOpen={modalWithdrawIsOpen}
                onRequestClose={() => setWithdrawIsOpen(false)}
                overlayClassName="modal-overlay"
            >
                <Form
                    onSubmit={() => {}}
                >
                    <div className="walletPage__modal-header">Withdraw</div>
                    <div className="walletPage__modal-form">
                        <div className="walletPage__modal-form__title">Receiver</div>
                        <div className="walletPage__modal-form__input">
                            <Input 
                                name="amount"
                                type="text"
                                placeholder="Type or paste"
                            />
                        </div>
                    </div>
                    <div className="walletPage__modal-button">
                        <Button type="submit">
                            WITHDRAW
                        </Button>
                    </div>
                </Form>
            </Modal>
        </Page>
    )
}