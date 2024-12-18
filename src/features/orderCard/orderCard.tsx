import { Button } from "@/shared/ui/button";
import "./style.scss";
import clsx from "clsx";
import { Typography } from "@/shared/ui/typography";
import { Link } from "react-router-dom";

export interface IPropsData {
    currency: string;
    coll: string;
    time: string;
    content: string;
    result: "loss" | "won" | "inProcess";
}

interface IPropsOrderCard {
    data?: IPropsData[];
}

export const OrderCard = ({
    data
}: IPropsOrderCard) => {
    return (
        <div className="orderList">
            {data && data.map((item, index) => (
                <Link to={`/result/${item.result}`} key={index}>
                    <div className={clsx("order", {
                        "loss": item.result === "loss",
                        "won": item.result === "won"
                    })}>
                        <Button className="order-more">More</Button>
                        <div className="order-header">
                            {item.currency} | <span>{item.coll}</span> | {item.time}
                        </div>
                        <div className="order-content">
                            {item.result === "loss" && <Typography className="loss" variant="h2">Lost</Typography>}
                            {item.result === "won" && <Typography className="won" variant="h2">Won</Typography>}
                            {item.result === "inProcess" && <Typography className="process" variant="h2">{item.content}</Typography>}
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    )
}