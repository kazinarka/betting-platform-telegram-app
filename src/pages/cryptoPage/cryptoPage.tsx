import { Page } from "@/components/Page";
import "./style.scss";
import { Card } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Typography } from "@/shared/ui/typography";
import { useParams } from "react-router-dom";
import {useEffect, useState} from "react";
import { web3 } from "@coral-xyz/anchor";
import {useWallet} from "@/contexts/WalletContext";
import Modal from "react-modal";
import {getTokenSymbol} from "@/sdk";

export const CryptoPage = () => {
    const {id} = useParams();
    const { client } = useWallet();
    const [name, setName] = useState<string>('');
    const [leftName, setLeftName] = useState<string>('');
    const [rightName, setRightName] = useState<string>('');
    const [leftVotesPercent, setLeftVotesPercent] = useState<string>('');
    const [rightVotesPercent, setRightVotesPercent] = useState<string>('');
    const [time, setTime] = useState<string>('');
    const [modalFees, setModalFees] = useState(false);
    const [managerFee, setManagerFee] = useState<number>(0);
    const [token, setToken] = useState<string>('');
    const [tokenAddress, setTokenAddress] = useState<string>('');

    const fetchData = async (address: web3.PublicKey) => {
        const betting = await client.fetchBetting(address)
        const name = betting.name

        setTokenAddress(betting.token == null ? '' : betting.token.toString())
        setToken(await getTokenSymbol('https://api.devnet.solana.com', betting.token == null ? undefined : betting.token.toString()))

        const leftVotesAmount = Number(betting.leftVotesAmount)
        const rightVotesAmount = Number(betting.rightVotesAmount)
        const totalVotes = leftVotesAmount + rightVotesAmount
        const leftVotesPercent = totalVotes != 0 ? (leftVotesAmount / totalVotes * 100).toFixed(2) : '0.00'
        const rightVotesPercent = totalVotes != 0 ? (rightVotesAmount / totalVotes * 100).toFixed(2) : '0.00'

        const startDate = Number(betting.startTime) * 1000
        const endDate = Number(betting.endTime) * 1000
        const bettingTime = endDate - startDate

        const bettingDays = Math.floor(bettingTime / (1000 * 60 * 60 * 24));
        const bettingHours = Math.floor((bettingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const bettingMinutes = Math.floor((bettingTime % (1000 * 60 * 60)) / (1000 * 60));

        const formattedBettingTime = `${bettingDays.toString().padStart(2, '0')}d ${bettingHours.toString().padStart(2, '0')}h ${bettingMinutes.toString().padStart(2, '0')}m`;

        setName(name.slice(0, name.indexOf('#')))
        setLeftName(betting.leftOption)
        setRightName(betting.rightOption)
        setLeftVotesPercent(leftVotesPercent)
        setRightVotesPercent(rightVotesPercent)
        setTime(formattedBettingTime)
        setManagerFee(betting.fee / 10)
    }

    useEffect(() => {
        if (id) {
            fetchData(new web3.PublicKey(id));
        }
    }, [id]);

    return (
        <Page navBar={false}>
            <div className="cryptoCardPage">
                <Card className="cryptoCard" variant="full">
                    <div className="cryptoCard-header">
                        <Typography variant="h2">
                            Token Price
                        </Typography>
                        <Button onClick={() => setModalFees(true)} className="cryptoCard-header__btn">
                            info
                        </Button>
                    </div>
                    <div className="cryptoCard-desc">
                        {name}
                        <span>|</span>
                        {time}
                    </div>
                    <div className="cryptoCard-stats">
                        <Typography variant="h3">Ruffle</Typography>
                        <div className="statsBlock">
                            <div className="statsBlock__title">Statistics</div>
                            <div className="statsBlock__scale">
                                <div style={{width: (leftVotesPercent == '0.00' && rightVotesPercent == '0.00') ? '50.00%' : leftVotesPercent + '%'}} className="statsBlock__scale--active"></div>
                            </div>
                            <div className="statsBlock__bottom">
                                <span>{leftVotesPercent}%</span>
                                <span>{rightVotesPercent}%</span>
                            </div>
                        </div>
                    </div>
                    <div className="cryptoCard-btns">
                        <Button>GO {leftName}</Button>
                        <Button>GO {rightName}</Button>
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
                    <span>Info</span>
                </div>
                <div className="homePage__modal-content">
                    <div className="homePage__modal-content__row">
                        <div className="homePage__modal-content__row-title"><span>Manager fee:</span> {managerFee}%</div>
                        <div className="homePage__modal-content__row-desc">Percentage of the rate that goes to manager wallet after platform fee</div>
                    </div>
                    <div className="homePage__modal-content__row">
                        <div className="homePage__modal-content__row-title"><span>Token:</span> {token}</div>
                        <div className="homePage__modal-content__row-desc">Ruffle currency symbol</div>
                    </div>
                    {tokenAddress && (
                      <div className="homePage__modal-content__row">
                          <div className="homePage__modal-content__row-title"><span>Token address:</span> {tokenAddress}</div>
                          <div className="homePage__modal-content__row-desc">Ruffle currency address</div>
                      </div>
                    )}
                </div>
            </Modal>
        </Page>
    )
}
