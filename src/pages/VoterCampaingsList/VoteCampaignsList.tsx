import React, { useEffect, useCallback } from "react";
import styles from "./voteCampaignsList.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { IForm } from "../../services/api/compaings/types.ts";
import { fetchUsersPoolsDetailDataThunk, fetchUsersPoolsThunk, fetchUsersVotedPoolsThunk } from "../../services/redux/reducers/usersPools/actions.ts";


const VoteCampaignsList: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Vote campaigns`);
  const navigate = useNavigate();
  const { org_id } = useParams();

  const dispatch = useAppDispatch();
  const { forms, votedForms, organizationData, loading } = useAppSelector(state => state.usersPools);

  useEffect(() => {
    dispatch(fetchUsersPoolsThunk(org_id as string));
    dispatch(fetchUsersVotedPoolsThunk(org_id as string));
  }, [dispatch, org_id]);

  const handleClick = useCallback(async (formId: string) => {
    await dispatch(fetchUsersPoolsDetailDataThunk(formId));
    navigate(`/vote-time/${formId}`)
  }, [dispatch, navigate]);

  const renderItem = useCallback((form: IForm, i: number, voted?: boolean) => (
    <div key={`${i}-${form.id}`} className={styles.formCard}>
      <div className={styles.formContent}>
        <h3 className={styles.formText} title={form.title}>{form.title}</h3>
        <p className={styles.formText} title={form.description}>{form.description}</p>
      </div>
      <div className={styles.formBtns}>
        {!voted ? <button className={styles.formBtn} onClick={() => handleClick(form.id)}>
          View
        </button> : <p className={styles.formVoted}>Voted</p>
        }
      </div>
    </div>
  ), [handleClick]);

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={`container ${styles.container}`}>
        <h2 className={styles.title}>Available campaigns</h2>

        {organizationData?.logo && <img src={organizationData?.logo} alt="logo" className={styles.logo} />}

        {
          (forms.length > 0 || votedForms.length > 0) ? <> <div className={styles.content}>
            <div className={styles.header}>
              <div className={styles.headerLeft}>
                <h3 className={styles.formTitle}>Title</h3>
                <h3 className={styles.formTitle}>Description</h3>
              </div>
              <h3 className={`${styles.formTitle} ${styles.formTitleAction}`}>Action</h3>
            </div>
            <div className={styles.formContainer}>
              {loading ? 'Loading...' : (
                <>
                  {forms.length > 0 && forms?.map((item, i) => renderItem(item, i))}
                  {votedForms.length > 0 && votedForms?.map((item, i) => renderItem(item, i, true))}
                </>
              )}
            </div>
          </div>
          </> : <p className={styles.noavailableText}>No available polls</p>
        }
      </section>
    </motion.main>
  );
};

export default VoteCampaignsList;