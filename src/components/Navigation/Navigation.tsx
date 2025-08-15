import React from "react";
import { Link } from "react-router-dom";

import styles from "./navigation.module.scss";

const Navigation: React.FC = () => {
  return (
    <nav className={styles.nav}>
      <ul className={styles.menu}>
        <li className={styles.menuItem}>
          <Link to="/who-we-are">Who We Are</Link>
        </li>
        <li className={styles.menuItem}>
          <Link to="/how-it-works">How it Works</Link>
        </li>
        <li className={styles.menuItem}>
          <Link to="/contact-us">Contact Us</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
