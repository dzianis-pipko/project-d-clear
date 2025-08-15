import React from "react";
import { Link } from "react-router-dom";

import styles from "./footer.module.scss";

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <p className={styles.name}>ClearVote</p>
      <Link className={styles.email} to="mailto:info@clearvote.io">
        info@clearvote.io
      </Link>
      <ul className={styles.menu}>
        <li className={styles.menuItem}>
          <Link className={styles.menuLink} to="/privacy">
            Privacy Policy
          </Link>
        </li>
        <li className={styles.menuItem}>
          <Link className={styles.menuLink} to="/terms">
            Terms & Conditions
          </Link>
        </li>
      </ul>
      <span>©2023 by ClearVote OÜ</span>
    </footer>
  );
};

export default Footer;
