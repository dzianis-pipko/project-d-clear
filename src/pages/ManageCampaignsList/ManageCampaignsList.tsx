import React, { useCallback, useEffect } from "react";
import styles from "./manageCampaignsList.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import TrashIcon from "../../components/SvgIcons/TrashIcon.tsx";
import { fetchCompaingsThunk, removeCompaingsThunk } from "../../services/redux/reducers/manageCompaings/actions.ts";
import { IForm } from "../../services/api/compaings/types.ts";
import EditIcon from "../../components/SvgIcons/EditIcon.tsx";
import { fetchOrganizationDataThunk } from "../../services/redux/reducers/manageOrganization/actions.ts";
import GoBack from "../../components/GoBack/GoBack.tsx";


const ManageCampaignsList: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Manage vote campaigns`);
  const dispatch = useAppDispatch();

  const { forms } = useAppSelector(state => state.manageCompaings);
  const { data: { logo } } = useAppSelector(state => state.manageOrganization);


  const handleRemoveForm = useCallback((id: string) => {
    const result = confirm('Are you sure you want to remove this form?');
    if (result) {
      dispatch(removeCompaingsThunk(id));
    }
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchCompaingsThunk());
    dispatch(fetchOrganizationDataThunk());
  }, [dispatch]);

  const renderItem = useCallback((form: IForm, i: number) => (
    <div key={`${i}-${form.id}`} className={styles.formCard}>
      <div className={styles.formContent}>
        <h3 className={styles.formText} title={form.title}>{form.title}</h3>
        <p className={styles.formText} title={form.description}>{form.description}</p>
      </div>
      <div className={styles.formBtns}>
        <NavLink to={`/manage-voting-campaigns/${form.id}`} className={styles.formBtn}>
          <EditIcon className={`${styles.formIcon} ${styles.editIcon}`} />
        </NavLink>
        <button className={styles.formBtn} onClick={() => handleRemoveForm(form.id)}>
          <TrashIcon className={`${styles.formIcon} ${styles.trashIcon}`} />
        </button>
      </div>
    </div>
  ), [handleRemoveForm]);

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={`container ${styles.container}`}>
        <GoBack className={styles.goback} path="/board" />
        <h2 className={styles.title}>Manage your Voting Campaigns</h2>

        {logo && <img src={logo} alt="logo" className={styles.logo} />}

        <p className={styles.subtitle}>Here you can create a track you current and closed voting campaigns, or create a new one</p>

        <NavLink className={styles.btn} to="/manage-voting-campaigns/create">Create new campaign</NavLink>

        <div className={styles.content}>
          <h3 className={styles.formTitle}>Forms list</h3>
          <div className={styles.formContainer}>
            {forms?.map(renderItem)}
          </div>

        </div>
      </section>
    </motion.main>
  );
};

export default ManageCampaignsList;