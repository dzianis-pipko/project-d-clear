import React, { useEffect } from "react";
import styles from "./loyaltyProgramm.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { NavLink } from "react-router-dom";
import { format } from "date-fns";
import { updatePointsDateThunk } from "../../services/redux/reducers/user/actions.ts";

const LoyaltyProgramm: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Loyalty Programm`);

  const { data, pointsDate } = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(updatePointsDateThunk());
  }, []);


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
          Your CVP Loyalty Wallet,
          <br /> {data.first_name}
        </h2>
        <p className={styles.description}>
          Thanks for being with us, this is your loyalty dashboard. Here you can
          see your current ClearVote Points (CVP)
          <br />
          <span className={styles.bold}>balance</span>, check your CVP earning{" "}
          <span className={styles.bold}>history</span> and{" "}
          <span className={styles.bold}>redeem</span> your points.
        </p>
        <p className={styles.description}>
          Your current balance is:{" "}
          <span className={styles.bold}>{data.points} CVP</span> as of{" "}
          {pointsDate ? format(new Date(pointsDate), "dd.MM.yyyy") : ""}
        </p>
        <div className={styles.btnsWrapper}>
          <NavLink to="/loyalty-programm/history" className={styles.btn}>
            CVP Earning History
          </NavLink>
          <NavLink to="/loyalty-programm/redeem" className={styles.btn}>
            Redeem Your CVP
          </NavLink>
        </div>
      </section>
    </motion.main>
  );
};

export default LoyaltyProgramm;
