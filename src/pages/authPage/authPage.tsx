import { Typography } from "@/shared/ui/typography";
import "./style.scss";
import { Form } from "@/shared/ui/form";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { useNavigate } from "react-router-dom";
import { Page } from "@/components/Page";

export const AuthPage = () => {
    const navigate = useNavigate();
    const skip = () => {
        navigate("/home")
    }

    const onSubmit = () => {
        
    }

    return (
        <Page back={false} navBar={false}>
            <div className="authPage">
                <Typography variant="h1">Registration</Typography>
                <Typography variant="p">Connect your wallet</Typography>
                <Card variant="full">
                    <Form onSubmit={onSubmit}>
                        <Input 
                            name="id"
                            placeholder="Wallet id"
                            label="Your Wallet id"
                        />
                        <Input 
                            name="idTwo"
                            placeholder="Wallet id"
                            label="Wallet id"
                        />
                    </Form>
                    <div className="authPage__btns">
                        <Button theme="primary">Save and start</Button>
                        <Button onClick={skip} theme="primary">Skip for now</Button>
                    </div>
                </Card>
            </div>
        </Page>
    )
}