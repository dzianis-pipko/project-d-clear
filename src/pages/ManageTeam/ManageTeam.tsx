import React, { useMemo } from "react";
import styles from "./manageTeam.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { addOrganizationTeamMemberThunk } from "../../services/redux/reducers/manageTeam/actions.ts";
import { notification } from "antd";
import { NotificationPlacement } from "antd/es/notification/interface";
import GoBack from "../../components/GoBack/GoBack.tsx";
import { AddOrganizationTeamMemberRequest } from "../../services/api/team/types.ts";

const ManageTeam: React.FC = () => {
  const navigate = useNavigate();
  const params = useParams()

  const dispatch = useAppDispatch();

  const { data } = useAppSelector(state => state.manageTeam);
  const { data : {logo} } = useAppSelector(state => state.manageOrganization);

  const selectedItem = useMemo(() => data.find(team => team.id === Number(params?.id) || null), [data, params?.id]);

  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Manage team`);

  const [api, contextHolder] = notification.useNotification();

  const openNotification = (placement: NotificationPlacement, message: string) => {
    api.info({
      message: message,
      placement,
    });
  };

  const handleErrorResponse = (error: any) => {
    
    if (error.response) {
      openNotification('bottom', JSON.stringify(error.response.data, null, 2).length > 500 ? `Status - ${error.response?.status} ${JSON.stringify(error.response?.data, null, 2)?.slice(0, 500)}...` : `Status - ${error.response?.status} ${JSON.stringify(error.response.data, null, 2)}`);
    } else {
      openNotification('bottom', 'An error occurred while sending the request.');
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddOrganizationTeamMemberRequest>({
    defaultValues: {
      email: selectedItem?.user?.email ?? '',
      display_name: selectedItem?.user.display_name ?? '',
      title: selectedItem?.title ?? '',
      mobile_number: selectedItem?.user.mobile_number ?? '',
    }
  });

  const onSubmit = async (data: AddOrganizationTeamMemberRequest) => {
    if (!selectedItem) {
      const response = await dispatch(addOrganizationTeamMemberThunk(data));
      if (addOrganizationTeamMemberThunk.fulfilled.match(response)) {
        openNotification('top', 'Succesfully added new member');
        navigate(-1);
      } else {
        handleErrorResponse(response.payload );
      }
      return;
    }
    // dispatch(editTeamMemberAction(data));
    // openNotification('top', 'Succesfully edited');
  }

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

        <h2 className={styles.title}>Manage your Team Member</h2>

        {logo && <img src={logo} alt="logo" className={styles.logo} />}

        <p className={styles.subtitle}>Here you can add or remover your team member (up to 10). As a default, their status is set as "Contributor", meaning they can create and track a poll/voting campaign, but they cannot change any organization details</p>

        <div className={styles.content}>
          <h3 className={styles.formTitle}>Manage your team: New Member</h3>
          <div>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
              <div className={styles.formLeft}>
                <div className={styles.inputWrapper}>
                  <label htmlFor="display_name" className={styles.label}>Contributor's Name</label>
                  <input id="display_name"
                    className={`${styles.input} ${errors.display_name ? styles.input__error : ""}`}
                    {...register("display_name", { required: true })}
                    type="text"
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="email" className={styles.label}>Contributor's Email</label>
                  <input id="email"
                    className={`${styles.input} ${errors.email ? styles.input__error : ""}`}
                    {...register("email", { required: true, pattern: /^[\w.]+@\w+\.\w+/i })}
                    type="text"
                    aria-invalid={errors.email ? "true" : "false"}
                  />
                </div>
              </div>

              <div className={styles.formRight}>


                <div className={styles.inputWrapper}>
                  <label htmlFor="title" className={styles.label}>Contributor's Title</label>
                  <input id="title"
                    className={`${styles.input} ${errors.title ? styles.input__error : ""
                      }`}
                    {...register("title", { required: true })}
                    type="text"
                    aria-invalid={errors.title ? "true" : "false"}
                  />
                </div>


                <div className={styles.inputWrapper}>
                  <label htmlFor="mobile_number" className={styles.label}>Contributor's Phone</label>
                  <input id="mobile_number"
                    className={`${styles.input} ${errors.mobile_number ? styles.input__error : ""}`}
                    {...register("mobile_number", { required: true })}
                    type="tel"
                  />
                </div>
              </div>
              <button className={`${styles.formButton} ${Boolean(selectedItem) && styles.disabled}`} disabled={Boolean(selectedItem)}>{selectedItem ? 'Edit Member' : 'Add Member'}</button>
            </form>
          </div>
        </div>
        {contextHolder}
      </section>
    </motion.main>
  );
};

export default ManageTeam;

