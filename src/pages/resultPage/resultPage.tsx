import { useParams } from "react-router-dom";
import "./style.scss";
import { LossResult } from "./components/lossResult";
import { WonResult } from "./components/wonResult";
import { DrawResult } from "./components/drawResult";

export const ResultPage = () => {

    const params = useParams();

    return (
        <>
            {params.id === "loss" && <LossResult />}
            {params.id === "won" && <WonResult />}
            {params.id === "inProcess" && <DrawResult />}
        </>
    )
}