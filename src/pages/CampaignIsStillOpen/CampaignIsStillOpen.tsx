import React from "react";
import styles from "./campaignIsStillOpen.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const CampaignIsStillOpen: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Campaign is still open`);

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={styles.content}>
        <h2 className={styles.title}>
          Shareholders General Meeting - AAPL <br /> [DateOfEvent] <br /> Voting
          Campaign is still Open
        </h2>
        <div className={styles.descriptionWrap}>
          <p className={styles.description}>
            Your Current Status: <span className={styles.bold}>Voted</span>
          </p>
          <p className={styles.description}>
            Thank you for your participation. The voting campaign is still open
            untill <span className={styles.bold}>YY.11.2023.</span> TheRequests
            will be processed after this date.
          </p>
          <p className={styles.description}>
            Current Participation rate on Clear Vote:{" "}
            <span className={styles.bold}>40% as of [current date]</span>
          </p>
          <p className={styles.description}>
            Have you changed your mind? You can modifiy your voting instructions
            until the [end campaign date]
          </p>
        </div>

        <div className={styles.btnsWrapper}>
          <NavLink to="/" className={styles.btn}>
            Change my Voting Instructions
          </NavLink>
        </div>
      </section>
    </motion.main>
  );
};

export default CampaignIsStillOpen;
