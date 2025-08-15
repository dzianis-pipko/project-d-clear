import React, { useEffect, useCallback } from "react";
import styles from "./manageTeamList.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
// import logoImage from "../../assets/images/stockPortfolio/apple.png";
import TrashIcon from "../../components/SvgIcons/TrashIcon.tsx";
import { fetchOrganizationTeamDataThunk, removeOrganizationTeamMemberThunk } from "../../services/redux/reducers/manageTeam/actions.ts";
import { Roles, UserOrganization } from "../../services/api/team/types.ts";
import { fetchOrganizationDataThunk } from "../../services/redux/reducers/manageOrganization/actions.ts";
import GoBack from "../../components/GoBack/GoBack.tsx";

const ManageTeamList: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Manage team`);

  const dispatch = useAppDispatch();

  const { data, loading } = useAppSelector(state => state.manageTeam);
  const { data: { logo } } = useAppSelector(state => state.manageOrganization);

  useEffect(() => {
    dispatch(fetchOrganizationTeamDataThunk());
    dispatch(fetchOrganizationDataThunk());
  }, [dispatch]);

  const handleRemoveTeam = useCallback((email: string) => {
    const result = confirm('Are you sure you want to remove this team?');
    if (result) {
      dispatch(removeOrganizationTeamMemberThunk({ email }))
    }
  }, [dispatch]);

  const renderItem = useCallback((item: UserOrganization, i: number) => (
    <div key={`${item.id}-${i}`} className={styles.teamCard}>
      <div className={styles.teamContent}>
        <h4 className={styles.teamText} title={item.user.display_name}>{item.user.display_name || '----'}</h4>
        <p className={styles.teamText} title={item.user.email}>{item.user.email || '----'}</p>
        <h4 className={styles.teamText} title={item.role}>{item.role || '----'}</h4>
        <p className={styles.teamText} title={item.user.mobile_number}>{item.user.mobile_number || '----'}</p>
      </div>

      <div className={styles.teamBtns}>
        {/* <NavLink to={`/manage-team/${item.id}`} className={styles.teamBtn}>
          <EditIcon className={`${styles.teamIcon} ${styles.editIcon}`} />
        </NavLink> */}
        {item.role !== Roles.owner && (
          <button className={styles.teamBtn} onClick={() => handleRemoveTeam(item.user.email)}>
            <TrashIcon className={`${styles.teamIcon} ${styles.trashIcon}`} />
          </button>
        )}
      </div>
    </div>
  ), [handleRemoveTeam]);

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={`container ${styles.container}`}>
        <GoBack className={styles.goback} path="/board"/>

        <h2 className={styles.title}>Manage your Team Members</h2>

        {logo && <img src={logo} alt="logo" className={styles.logo} />}

        <NavLink className={styles.btn} to="/manage-team/create">Add new member</NavLink>
        <div className={styles.content}>
          <h3 className={styles.formTitle}>Teams list</h3>
          <div className={styles.teamContainer}>
            {!loading ?
              data.length > 0 && data.map(renderItem)
              : 'Loading...'}
          </div>
        </div>
      </section>
    </motion.main>
  );
};

export default ManageTeamList;

