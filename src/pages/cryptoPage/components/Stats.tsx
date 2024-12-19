import "./style.scss";

export const Stats = () => {
    return (
        <div className="statsBlock">
            <div className="statsBlock__title">Statistics</div>
            <div className="statsBlock__scale">
                <div style={{width: "70.01%"}} className="statsBlock__scale--active"></div>
            </div>
            <div className="statsBlock__bottom">
                <span>70.01 % Buys</span>
                <span>29.99% Sells</span>
            </div>
        </div>
    )
}