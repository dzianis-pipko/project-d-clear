import React from "react";
import styles from "./perProposal.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const PerProposal: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Per proposal`);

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
          Shareholders General Meeting - AAPL <br /> [DateOfEvent] <br />
        </h2>
        <div className={styles.descriptionWrap}>
          <p className={styles.description}>
            Thank you for your trust. The voting campaign you organised has
            ended on <span className={styles.bold}>YY.11.2023</span> and the
            results are no processed and final.
          </p>

          <p className={styles.description}>
            Participation Rate on Clear Vote:
            <span className={styles.bold}>40%</span>
          </p>

          <p className={styles.description}>
            Total Participation Rate{" "}
            <span className={styles.bold}>
              20% [we want to display it if accessible on the investors pages
              for publicly listed companies]{" "}
            </span>
          </p>
        </div>
      </section>
      <section className={styles.voteFormWrap}>
        <div className={styles.formRight}>
          <h3>Final Results per Proposal</h3>
          <p className={styles.formRightDesc}>(Based on all casted ballots)</p>
          <form className={styles.formWrap} onSubmit={() => {}}>
            {/* items */}
            <div className={styles.formItem}>
              <div className={styles.formItem__left}>
                <h4>1. Approval of FY2024 Budget</h4>
                <p className={styles.formItem__leftDesc}>
                  Final Status: <span>Approved</span>
                </p>
              </div>
              <div className={styles.formItem__right}>
                <span className={styles.form__questionTitle}>Results</span>
                <div className={styles.form__questions}>
                  <label className={styles.form__label}>
                    <input
                      className={`${styles.form__input} `}
                      type="radio"
                      value={""}
                    />
                    <span className={`${styles.form__checkmark}`}></span>
                    <span className={styles.form__answer}>For - 60%</span>
                  </label>
                  <label className={styles.form__label}>
                    <input
                      className={`${styles.form__input} `}
                      type="radio"
                      value={""}
                    />
                    <span className={`${styles.form__checkmark}`}></span>
                    <span className={styles.form__answer}>Against - 30%</span>
                  </label>
                  <label className={styles.form__label}>
                    <input
                      className={`${styles.form__input} `}
                      type="radio"
                      value={""}
                    />
                    <span className={`${styles.form__checkmark}`}></span>
                    <span className={styles.form__answer}>Abstain - 10%</span>
                  </label>
                </div>
              </div>
            </div>
            {/* items */}
            <div className={styles.formItem}>
              <div className={styles.formItem__left}>
                <h4>2. Approval of Executive Compensation</h4>
                <p className={styles.formItem__leftDesc}>
                  Final Status: <span>Rejected</span>
                </p>
              </div>
              <div className={styles.formItem__right}>
                <span className={styles.form__questionTitle}>Results</span>
                <div className={styles.form__questions}>
                  <label className={styles.form__label}>
                    <input
                      className={`${styles.form__input} `}
                      type="radio"
                      value={""}
                    />
                    <span className={`${styles.form__checkmark}`}></span>
                    <span className={styles.form__answer}>For - 60%</span>
                  </label>
                  <label className={styles.form__label}>
                    <input
                      className={`${styles.form__input} `}
                      type="radio"
                      value={""}
                    />
                    <span className={`${styles.form__checkmark}`}></span>
                    <span className={styles.form__answer}>Against - 30%</span>
                  </label>
                  <label className={styles.form__label}>
                    <input
                      className={`${styles.form__input} `}
                      type="radio"
                      value={""}
                    />
                    <span className={`${styles.form__checkmark}`}></span>
                    <span className={styles.form__answer}>Abstain - 10%</span>
                  </label>
                </div>
              </div>
            </div>
            {/* items */}
            <div className={styles.formItem}>
              <div className={styles.formItem__left}>
                <h4>3. Shares Buyback</h4>
                <p className={styles.formItem__leftDesc}>
                  Final Status: <span>Approved</span>
                </p>
              </div>
              <div className={styles.formItem__right}>
                <span className={styles.form__questionTitle}>Results</span>
                <div className={styles.form__questions}>
                  <label className={styles.form__label}>
                    <input
                      className={`${styles.form__input} `}
                      type="radio"
                      value={""}
                    />
                    <span className={`${styles.form__checkmark}`}></span>
                    <span className={styles.form__answer}>For - 60%</span>
                  </label>
                  <label className={styles.form__label}>
                    <input
                      className={`${styles.form__input} `}
                      type="radio"
                      value={""}
                    />
                    <span className={`${styles.form__checkmark}`}></span>
                    <span className={styles.form__answer}>Against - 30%</span>
                  </label>
                  <label className={styles.form__label}>
                    <input
                      className={`${styles.form__input} `}
                      type="radio"
                      value={""}
                    />
                    <span className={`${styles.form__checkmark}`}></span>
                    <span className={styles.form__answer}>Abstain - 10%</span>
                  </label>
                </div>
              </div>
            </div>
            {/* items */}
            <button type="submit" className={styles.form__submit}>
              Verify the results in the Blockchain
            </button>
            <div className={styles.btnsWrapper}>
              <NavLink to="/" className={styles.btn}>
                Back to my dashboard
              </NavLink>
            </div>
          </form>
        </div>
      </section>
    </motion.main>
  );
};

export default PerProposal;
