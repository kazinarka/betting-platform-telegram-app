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
    value: number;
    result: "Lost" | "Won" | "Draw" | "In Progress";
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
                        "Lost": item.result === "Lost",
                        "Won": item.result === "Won",
                        "Draw": item.result === "Draw"
                    })}>
                        <Button className="order-more">More</Button>
                        <div className="order-header">
                            {item.currency} | <span>{item.coll}</span> | {item.time}
                        </div>
                        <div className="order-content">
                            {item.result === "Lost" && <Typography className="Lost" variant="h2">Lost</Typography>}
                            {item.result === "Won" && <Typography className="Won" variant="h2">Won</Typography>}
                            {item.result === "In Progress" && <Typography className="process" variant="h2">{item.content}</Typography>}
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    )
}
