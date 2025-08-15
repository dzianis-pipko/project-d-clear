import React, { useCallback } from "react";
import styles from "./voteForm.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { format } from "date-fns";
import type { Question } from "../../services/api/compaings/types.ts";
import { sendUsersPoolThunk } from "../../services/redux/reducers/usersPools/actions.ts";
import { NotificationPlacement } from "antd/es/notification/interface";
import { notification } from "antd";

const VoteForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { selectedPoolsData } = useAppSelector(state => state.usersPools);

  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Vote form`);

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

  const onSubmit = async (data: {[key: string]: string}) => {
    const response = await dispatch(sendUsersPoolThunk({pool_id: id as string, data}));
    if (sendUsersPoolThunk.fulfilled.match(response)) {
      navigate(`/vote-confirmation/${id}`);
    } else {
      handleErrorResponse(response.payload);
    }
  };

  const renderItem = useCallback((question: Question, i: number) => (
    <div key={`${question.id}-${i}`} className={styles.formItem}>
      <div className={styles.formItem__left}>
        <h4>{i + 1}. {question.text}</h4>
      </div>
      <div className={styles.formItem__right}>
        <span className={styles.form__questionTitle}>Your Vote</span>
        <div className={styles.form__questions}>
          {question.type === 'text' || question.type === 'integer' ? (
            <input
            className={`${styles.form__input_text} ${errors[question.id] ? styles.form__input_text_error : ''}`}
            type={question.type === 'integer' ? 'number' : "text"}
            {...register(String(question.id), { required: true })}
          />
          ) : (
            question.choices && question.choices?.map(choice => (
              <label
                key={choice}
                className={styles.form__label}
              >
                <input
                  className={`${styles.form__input} ${errors[question.id] ? styles.form__input_text_error : ''}`}
                  type="radio"
                  value={choice}
                  {...register(String(question.id), { required: true })}
                />
                <span className={`${styles.form__checkmark} ${errors[question.id] ? styles.form__checkmark_error : ''}`}></span>
                <span className={styles.form__answer}>{choice}</span>
              </label>
            ))
          )}
        </div>
      </div>
    </div>
  ), [errors, register])

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={styles.voteForm}>
        <div className="container">
          <div className={styles.voteFormNavWrapp}>
            <p>
              Your current CV Points Balance : <span>0 CVP</span>
            </p>
          </div>
          <div className={styles.voteFormHeaderWrap}>
            <h2>{selectedPoolsData?.title}</h2>
            <p className={styles.voteFormHeaderDesc}>
              You can cast your vote betwen {format(new Date(selectedPoolsData?.start_date as Date), 'dd.MM.yyyy') || '-'} and {format(new Date(selectedPoolsData?.end_date as Date), 'dd.MM.yyyy') || '-'}
            </p>
            <p className={styles.voteFormHeaderDesc}>
              Your identiy and your choices are protected in our permissioned
              private blockchain
            </p>

            <p className={styles.voteFormHeaderCurrent}>
              Current Status : <span>Not Voted</span>
            </p>

            {/* <a className={styles.buttonDoc} href="">
              Review Documentation before Voting
            </a> */}
          </div>
          <div className={styles.voteFormRate}>
            <p className={styles.voteFormRateText}>
              Current Participation Rate:
              <span className={styles.voteFormRateOne}>10%</span>{" "}
              <span className={styles.voteFormRateTwo}>
                [Display when PRate &gt; 5%]
              </span>
            </p>
          </div>
        </div>
      </section>
      <section className={styles.voteFormWrap}>
        <div className={styles.formLeft}>
          <h3>Please Vote</h3>
          <p>
            With ClearVote, you have now the say, and get rewarded for it.
            Vote2Earn
          </p>
        </div>
        <div className={styles.formRight}>
          <h3>Proposals</h3>
          <form className={styles.formWrap} onSubmit={handleSubmit(onSubmit)}>
            {selectedPoolsData?.json_data.questions?.map(renderItem)}

            <button type="submit" className={styles.form__submit}>
              Submit your Vote
            </button>
          </form>
        </div>
      </section>
      {contextHolder}
    </motion.main>
  );
};

export default VoteForm;
