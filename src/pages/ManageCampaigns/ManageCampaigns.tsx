import React, { useEffect } from "react";
import styles from "./manageCampaigns.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import VotingForm from "../../components/VotingForm/VotingForm.tsx";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import GoBack from "../../components/GoBack/GoBack.tsx";
import { IForm } from "../../services/api/compaings/types.ts";
import { clearCompaingsAction, fetchCampaignsDetailsThunk } from "../../services/redux/reducers/manageCompaings/actions.ts";

const ManageCampaigns: React.FC = () => {
  const params = useParams();

  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Manage vote campaigns`);

  const dispatch = useAppDispatch();

  const { selectedForm, loading } = useAppSelector(state => state.manageCompaings);
  const { data: { logo } } = useAppSelector(state => state.manageOrganization);

  useEffect(() => {
    if (params.id) {
      dispatch(fetchCampaignsDetailsThunk({ id: params.id }));
    }

    return () => {
      dispatch(clearCompaingsAction());
    }
  }, [dispatch, params]);

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={`container ${styles.container}`}>

        <GoBack className={styles.goback} />

        <h2 className={styles.title}>Manage your Voting Campaigns</h2>

        {logo && <img src={logo} alt="logo" className={styles.logo} />}

        <p className={styles.subtitle}>Here you can create a track you current and closed voting campaigns, or create a new one</p>

        <div className={styles.content}>
          {selectedForm && (
            <>
              <h3 className={styles.contentTitle}>My Voting Campaigns</h3>

              <div className={styles.row}>
                <div className={styles.info}>
                  <p className={styles.infoText}>AGM April 2023 | Status: Closed</p>
                  <button className={styles.infoBtn}>See Results</button>
                </div>
                <div className={styles.info}>
                  <p className={styles.infoText}>Product Shareholders Poll Iphone15| Status: Open</p>
                  <button className={styles.infoBtn}>Track</button>
                </div>
              </div>
            </>
          )}
          {
            loading ? 'Loading...' : selectedForm && (
              <VotingForm selectedItem={selectedForm as IForm} />
            )
          }
        </div>
      </section>
    </motion.main>
  );
};

export default ManageCampaigns;