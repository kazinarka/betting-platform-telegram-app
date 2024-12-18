import { Typography } from "@/shared/ui/typography";
import "./style.scss";
import { Button } from "@/shared/ui/button";
import { Page } from "@/components/Page";

export const DrawResult = () => {
    return (
        <Page navBar={false}>
            <div className="resultPage">
                <div className="resultPage-header">
                    <div className="resultPage-header__rate">USA Presidential election <div>|</div> <span>04.05</span></div>
                    <Typography variant="h1">
                        Draw
                    </Typography>
                    <img src="/draw.png" />
                </div>
                <div className="resultPage-won">
                    <div className="resultPage-won__display">
                        You won <span>00.0012 SOL</span>
                    </div>
                </div>
                <div className="resultPage-table">
                    <div className="resultPage-table__block">
                        <div className="resultPage-table__block-title">Your Guess:</div>
                        <div className="resultPage-table__block-desc">Trump</div>
                    </div>
                    <div className="resultPage-table__block">
                        <div className="resultPage-table__block-title">Order end:</div>
                        <div className="resultPage-table__block-desc">04.12.24</div>
                    </div>
                    <div className="resultPage-table__block">
                        <div className="resultPage-table__block-title">Result</div>
                        <div className="resultPage-table__block-desc">Neither</div>
                    </div>
                    <div className="resultPage-table__block">
                        <div className="resultPage-table__block-title">Order time:</div>
                        <div className="resultPage-table__block-desc">30.11.24</div>
                    </div>
                </div>
                <div className="resultPage-btns">
                    <Button>CLAIM!</Button>
                    <Button>LEAVE</Button>
                </div>
            </div>
        </Page>
    )
}