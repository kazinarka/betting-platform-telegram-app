import { Typography } from "@/shared/ui/typography";
import "./style.scss";
import { Button } from "@/shared/ui/button";
import { Page } from "@/components/Page";

export const WonResult = () => {
    return (
        <Page navBar={false}>
            <div className="resultPage">
                <div className="resultPage-header">
                    <div className="resultPage-header__rate">SOL <div>|</div> <span>UP</span> <div>|</div> 1H</div>
                    <Typography variant="h1">
                        Won
                    </Typography>
                    <img src="/won.png" />
                </div>
                <div className="resultPage-won">
                    <div className="resultPage-won__display">
                        You won <span>00.0012 SOL</span>
                    </div>
                </div>
                <div className="resultPage-table">
                    <div className="resultPage-table__block">
                        <div className="resultPage-table__block-title">Order duration:</div>
                        <div className="resultPage-table__block-desc">1H</div>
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