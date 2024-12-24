import { Card } from "@/shared/ui/card";
import "./style.scss";
import { Link } from "react-router-dom";
import { Typography } from "@/shared/ui/typography";
import clsx from "clsx";
import { Button } from "@/shared/ui/button";

export const SportContent = () => {
    return (
        <div className="gameTabContent">
            <img className="gameTabContent-img" src="/ball.png" />
            <Card variant="full" className="gameTabContent-full">
                <div className="orderList">
                    {/* Заместо 123 передаем переменную с нашим ID или чем либо еще для определния ставки */}
                    <Link to={`/game/${123}`}>
                        <div className={clsx("order")}>
                                <Button className="order-more">КХЛ</Button>
                                <div className="order-header">
                                    Today | <span>19:30</span> | Динамо
                                </div>
                                <div className="order-content">
                                    <Typography className="process" variant="h2">Динамо X ЦСКА</Typography>
                                </div>
                                <div className="order-bottom">
                                    <span>Динамо: 225 votes</span>
                                    <span>ЦСКА: 48 votes</span>
                                </div>
                            </div>
                    </Link>
                </div>
            </Card>
        </div>
    )
}