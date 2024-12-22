import { Card } from "@/shared/ui/card";
import "./style.scss";
import { Link } from "react-router-dom";
import {useEffect, useRef, useState} from "react";
import { useNavigate } from "react-router-dom";
import {useWallet} from "@/contexts/WalletContext";
import { web3 } from "@coral-xyz/anchor";
import { IPropsCryptoData } from "@/pages/cryptoPage/cryptoPage"

export const CryptoContent = () => {
    const { provider, client } = useWallet();
    const hasFetched = useRef(false);
    const [ruffles, setRuffles] = useState<IPropsCryptoData[]>([]);
    const navigate = useNavigate();

    const fetchData = async () => {
        let bettings = await client.findBettingsFiltered(new web3.PublicKey('4kMtMnYWFbsMc7M3jcdnfCceHaiXmrqaMz2QZQAmn88i'), undefined, undefined, 'Crypto')
        const currentTime = Date.now()

        bettings = await Promise.all(
          bettings.map(async betting => {
              const endTime = new Date(Number(betting.account.endTime) * 1000)
              if (endTime.getTime() - currentTime > 0) {
                  const name = betting.account.name
                  const leftVotesAmount = Number(betting.account.leftVotesAmount)
                  const rightVotesAmount = Number(betting.account.rightVotesAmount)
                  const totalVotes = leftVotesAmount + rightVotesAmount
                  const leftVotesPercent = totalVotes != 0 ? (leftVotesAmount / totalVotes).toFixed(2) : '0'
                  const rightVotesPercent = totalVotes != 0 ? (rightVotesAmount / totalVotes).toFixed(2) : '0'

                  const startDate = Number(betting.account.startTime) * 1000
                  const endDate = Number(betting.account.endTime) * 1000
                  const bettingTime = endDate - startDate

                  const bettingHours = Math.floor(bettingTime / (1000 * 60 * 60));
                  const bettingMinutes = Math.floor((bettingTime % (1000 * 60 * 60)) / (1000 * 60));

                  const formattedBettingTime = `${bettingHours.toString().padStart(2, '0')}H ${bettingMinutes.toString().padStart(2, '0')}M`;
                  const address = await client.pda.betting(betting.account.manager, name)

                  return {
                      name: name.slice(0, name.indexOf('#')),
                      leftName: betting.account.leftOption,
                      rightName: betting.account.rightOption,
                      leftVotesPercent,
                      rightVotesPercent,
                      time: formattedBettingTime,
                      bettingAddress: address.toString()
                  }
              }
          })
        )

        setRuffles(bettings.filter(betting => betting !== undefined))
    }

    useEffect(() => {
        console.log(ruffles)
        if (navigate) {
            if (hasFetched.current) return;
            hasFetched.current = true;
            fetchData();
        }
    }, [navigate, ruffles]);

    return (
        <div className="gameTabContent">
            <img className="gameTabContent-img" src="/chart.png" />
            <Card variant="full" className="gameTabContent-full">
                <Link className="gameTabContent-cryptoBlock" to="/crypto">
                    <div className="gameTabContent-cryptoBlock__img">
                        <img src="/solana.png" alt="" />
                    </div>
                    <div className="gameTabContent-cryptoBlock__title">Solana</div>
                    <div className="gameTabContent-cryptoBlock__next">
                        <svg width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.5484 9.63229C10.6491 9.73133 10.7291 9.84917 10.7836 9.979C10.8381 10.1088 10.8662 10.2481 10.8662 10.3887C10.8662 10.5294 10.8381 10.6686 10.7836 10.7985C10.7291 10.9283 10.6491 11.0461 10.5484 11.1452L1.9537 19.6685C1.85383 19.7683 1.73501 19.8476 1.60409 19.9017C1.47317 19.9558 1.33275 19.9836 1.19092 19.9836C1.0491 19.9836 0.908674 19.9558 0.777756 19.9017C0.646837 19.8476 0.528014 19.7683 0.42814 19.6685C0.327444 19.5694 0.247519 19.4516 0.192976 19.3218C0.138433 19.1919 0.110352 19.0527 0.110352 18.912C0.110352 18.7714 0.138433 18.6321 0.192976 18.5023C0.247519 18.3725 0.327444 18.2546 0.42814 18.1556L8.27083 10.3887L0.42814 2.62187C0.225837 2.42125 0.112185 2.14915 0.112185 1.86543C0.112185 1.58171 0.225837 1.3096 0.42814 1.10898C0.630442 0.908362 0.904823 0.795654 1.19092 0.795654C1.47702 0.795654 1.7514 0.908362 1.9537 1.10898L10.5484 9.63229Z" fill="white" />
                        </svg>
                    </div>
                </Link>
            </Card>
        </div>
    )
}
