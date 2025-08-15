import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./goBack.module.scss";
import ArrowIcon from "../SvgIcons/ArrowIcon";

interface IGoBackProps {
    className?: string;
    path?: string;
}

const GoBack: React.FC<IGoBackProps> = ({ className, path }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        if (path) {
            navigate(path);
        } else {
            navigate(-1);
        }
    }

    return (
        <button className={`${styles.btn} ${className}`} onClick={handleClick}>
            <ArrowIcon className={styles.img} />
        </button>
    );
};

export default GoBack;
