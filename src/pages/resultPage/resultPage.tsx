import { useParams } from "react-router-dom";
import "./style.scss";
import { useEffect } from "react";

export const ResultPage = () => {

    const params = useParams();

    useEffect(() => {
        console.log(params);
    }, [params]);

    return (
        <></>
    )
}