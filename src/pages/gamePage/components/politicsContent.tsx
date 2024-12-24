import { Button } from "@/shared/ui/button";
import "./style.scss";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { Card } from "@/shared/ui/card";
import { Typography } from "@/shared/ui/typography";

export const PoliticsContent = () => {
    return (
        <div className="gameTabContent">
            <img className="gameTabContent-img" src="/megaphone.png" />
            <Card variant="full" className="gameTabContent-full">
                <div className="orderList">
                    {/* Заместо 123 передаем переменную с нашим ID или чем либо еще для определния ставки */}
                    <Link to={`/game/${123}`}>
                        <div className={clsx("order")}>
                                <Button className="order-more">Vote</Button>
                                <div className="order-header">
                                    USA Presidential election | <span>04.05</span>
                                </div>
                                <div className="order-content">
                                    <Typography className="process" variant="h2">Trump X Harris</Typography>
                                </div>
                                <div className="order-bottom">
                                    <span>Trump: 225 votes</span>
                                    <span>Harris: 48 votes</span>
                                </div>
                            </div>
                    </Link>
                </div>
            </Card>
        </div>
    )
}