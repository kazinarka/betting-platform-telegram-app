import clsx from "clsx";
import "./Card.scss";

interface IPropsCard {
    children: React.ReactNode;
    variant: "full" | "primary";
    className?: string;
}

export const Card = ({
    children,
    variant,
    className,
    ...props
}:IPropsCard) => {
    return (
        <div className={clsx("card", `card--${variant}`, className)} {...props}>
            {children}
        </div>
    )
}