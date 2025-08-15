import React from "react";
import styles from "./campaignIsStillOpenSecond.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const CampaignIsStillOpenSecond: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Campaign is still open second`);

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
          Shareholders General Meeting - AAPL <br /> [DateOfEvent] <br /> Your
          Voting Campaign is still Open
        </h2>
        <div className={styles.descriptionWrap}>
          <p className={styles.description}>
            This voting campaign is still open until:{" "}
            <span className={styles.bold}>YY.11.2023.</span> The results will be
            processed and communicated after this date.
          </p>

          <p className={styles.description}>
            Current Number of participants [NbofVoters] as of [Current Date]
            <span className={styles.bold}>40% as of [current date]</span>
          </p>

          <p className={styles.description}>
            Current Participation Rate on Clear Vote:{" "}
            <span className={styles.bold}>40% as of [current date]</span>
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

export default CampaignIsStillOpenSecond;
