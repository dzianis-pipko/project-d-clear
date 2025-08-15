import React, { ChangeEvent, useState } from "react";
import styles from "./voteTime.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { EmailIcon } from "../../components/SvgIcons";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { format } from "date-fns";
import { setControlNumberAction } from "../../services/redux/reducers/usersPools/actions.ts";


const VoteTime: React.FC = () => {
  const [controlNumber, setControlNumber] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { organizationData, selectedPoolsData } = useAppSelector(state => state.usersPools);

  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Vote time`);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.value === '') {
      setControlNumber('');
    }
    if (!Number(event.target.value)) {
      return;
    }
    setControlNumber(event.target.value);
  }

  const handleSubmit = () => {
    dispatch(setControlNumberAction(controlNumber));
    if(controlNumber.length === 6) {
      navigate(`/vote-form/${id}`);
    }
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
        <h2 className={styles.title}>It's Time to Vote!</h2>
        <div className={styles.content}>
          <div className={styles.contentBlock}>
            <div className={styles.textWrapper}>
              <p className={styles.text}>As shareholder of <span className={styles.link}>{organizationData.symbol}</span>, you have the right to vote during the companies Anual Meeting.</p>
              <p className={styles.text}>With ClearVote, you can not only vote securely and transparently but also <span className={styles.link}>Vote2Earn*</span></p>
              <p className={styles.text}>You hold {organizationData.quantity} shares representing {organizationData.quantity} voting rights.</p>
              <p className={styles.text}>The voting period starts on {format(new Date(selectedPoolsData.start_date), 'dd.MM.yyyy') || '-'} and ends on {format(new Date(selectedPoolsData.end_date), 'dd.MM.yyyy') || '-'}.</p>
              <p className={styles.text}>In order to vote, you need to retreive your <span className={styles.link}>control number</span>, it is personal and valid only once during this voting campain. You can choose to receive it via Text Message or E-mail (to the verified mobile number or email address you provided)</p>
            </div>
            <div className={styles.btnsWrapper}>
              {/* <button className={styles.btn}>Get my code by SMS <ChatIcon className={styles.icon} /></button> */}
              <button className={styles.btn}>Get my code by Email <EmailIcon className={styles.icon} /></button>
            </div>
          </div>
          {organizationData.logo && <img className={styles.logo} src={organizationData.logo} alt="logo" />}
        </div>
        <div className={styles.bottomContent}>
          <div className={styles.form}>
            <div className={styles.formContent}>
              <label htmlFor="controlNumber" className={styles.label}>Enter your Control Number *</label>
              <input value={controlNumber} onChange={handleChange} maxLength={6} placeholder="6 digits control number" name="" id="controlNumber" className={styles.input} />
            </div>
            <button className={styles.formBtn} onClick={handleSubmit}>
              Confirm Code & Start Voting
            </button>
          </div>
        </div>
      </section>
    </motion.main>
  );
};

export default VoteTime;
