import React from "react";
import {Link, useLocation} from "react-router-dom";

import logo from '/images/logo.png';

import styles from "./logo.module.scss";

const Logo: React.FC = () => {
	const location = useLocation();
	return location.pathname === '/' ? (
		<div className={styles.logo}>
			<img src={logo} alt="ClearVote"/>
		</div>
	) : (
		<Link to="/" className={styles.logo}>
			<img src={logo} alt="ClearVote"/>
		</Link>
	)
}

export default Logo;
