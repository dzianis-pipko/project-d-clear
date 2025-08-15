import React, { useEffect, useMemo } from "react";
import styles from "./organizersBoard.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
// import logoImage from "../../assets/images/stockPortfolio/apple.png";
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { fetchOrganizationDataThunk } from "../../services/redux/reducers/manageOrganization/actions.ts";

const OrganizersBoard: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Welcome a board`);
  
  const dispatch = useAppDispatch();

  const { data } = useAppSelector((state) => state.user);
  const { data : {logo} } = useAppSelector(state => state.manageOrganization);
  
  const isContributor = useMemo<boolean>(() => data.member_role === 'contributor', [data.member_role]);

  useEffect(() => {
    dispatch(fetchOrganizationDataThunk());
  }, [dispatch]);

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >

      <section className={`container ${styles.container}`}>
        <h2 className={styles.title}>Welcome a board, Tim</h2>

        {logo && <img src={logo} alt="logo" className={styles.logo} />}

        <div className={styles.content}>
          <p className={styles.text}>This is your Organization dashboard As an admin, here you can manage your company details, manage your team members (add/remove contributors), communicate with your shareholders and most importantly, <span className={styles.link}> create,
            distribute and track your voting campaigns</span>.
          </p>
          <div className={styles.btnsWrapper}>
            {isContributor ? (
              <NavLink to="/manage-voting-campaigns" className={styles.btn}>Manage Voting Campaigns</NavLink>
            ) : (
              <>
                <NavLink to="/manage-organization" className={styles.btn}>Manage Organization</NavLink>
                <NavLink to="/manage-team" className={styles.btn}>Manage Team</NavLink>
                <NavLink to="/manage-voting-campaigns" className={styles.btn}>Manage Voting Campaigns</NavLink>
              </>
            )}

          </div>
        </div>
      </section>
    </motion.main>
  );
};

export default OrganizersBoard;
