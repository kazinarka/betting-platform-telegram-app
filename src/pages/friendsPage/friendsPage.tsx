import { Typography } from "@/shared/ui/typography";
import "./style.scss";
import { Card } from "@/shared/ui/card";
import { Page } from "@/components/Page";
import { Button } from "@/shared/ui/button";
import { useEffect, useState } from "react";
export const FriendsPage = () => {
    const [friends, setFriends] = useState([1, 2]);

    useEffect(() => {
        setTimeout(() => {
            setFriends([]);
        }, 5000)
    }, [])

    return (
        <Page>
            <div className="friendsPage">
                <Typography variant="h1">Friends</Typography>
                <Typography variant="p">Invite friends and get more DPS points</Typography>
                <div className="container">
                    <Card className="card--info" variant="primary" >
                        <Typography variant="p">Gained rating points</Typography>
                        <Typography variant="h1">20.00 points</Typography>
                        <Button>Leaderboard</Button>
                    </Card>
                </div>
                <Card variant="full">
                    <div className="card__header">
                        <Typography variant="h3">Your referrals</Typography>
                        <Button>Invite</Button>
                    </div>
                    {friends.length !== 0 ? 
                        <div className="friends__list">
                            {friends.map((item, index) => (
                                <div className="friendsCard" key={index}>
                                    <div className="circle"></div>
                                    <div className="friendsCard-info">
                                        <div className="friendsCard-info__header">
                                            <div className="nickname">@hcirtom</div>
                                            <div className="date">21.11.2024</div>
                                        </div>
                                        <div className="friendsCard-info__points">+10.00 points</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        :
                        <div className="empty">
                            <img src="/gift.png" width={100} height={100} />
                            <Typography variant="h3">Now your list is empty. <br />Invite friends and start earning.</Typography>
                        </div>
                    }
                </Card>
            </div>
        </Page>
    )
}