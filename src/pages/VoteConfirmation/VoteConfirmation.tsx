import React from "react";
import styles from "./voteConfirmation.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { useAppSelector } from "../../hooks/redux.ts";

const VoteConfirmation: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Vote Confirmation`);

  const { selectedPoolsData, organizationData, controlNumber } = useAppSelector(state => state.usersPools);

  const handlePrintClick = () => {
    // window.history.back();
    window.print();
  };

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
              Your current CV Points Balance : <a>10 CVP</a>
            </p>
          </div>
          <div className={styles.voteFormHeaderWrap}>
            <h2>{selectedPoolsData.title} - {organizationData.company_name}</h2>
            <p className={styles.voteFormHeaderDescTitle}>
              Thank you for Voting!
            </p>
            <p className={styles.voteFormHeaderDesc}>
              Your choices for {organizationData.company_name} based on the Control Number {controlNumber}
              {' '}have been submitted through our private blockchain.
            </p>

            <p className={styles.voteFormHeaderDescTwo}>
              Thanks to ClearVote's Vote2Earn program, you have earned{" "}
              <span>10 CV points</span>.
            </p>
            <p className={styles.voteFormHeaderDescThree}>
              They are already in your <a href="">wallet</a>{" "}
            </p>

            <p className={styles.voteFormHeaderCurrent}>
              Current Status : <span>Voted</span>
            </p>

            <a className={styles.buttonDoc} href="">
              Verify my Vote in the Blockchain: [BC explorer link]
            </a>

            <button onClick={handlePrintClick} className={styles.buttonPrint}>
              Print my Voting Instructions
              <svg
                data-bbox="33 29 133.333 141.667"
                viewBox="0 0 200 200"
                height="17.33"
                width="18.45"
                data-type="shape"
              >
                <g>
                  <path
                    d="M149.667 70.667H158A8.333 8.333 0 0 1 166.333 79v58.333a8.333 8.333 0 0 1-8.333 8.334h-8.333v16.666a8.334 8.334 0 0 1-8.334 8.334H58a8.333 8.333 0 0 1-8.333-8.334v-16.666h-8.334A8.334 8.334 0 0 1 33 137.333V79a8.333 8.333 0 0 1 8.333-8.333h8.334V37.333A8.333 8.333 0 0 1 58 29h73.274c1.105 0 2.165.439 2.946 1.22l14.226 14.226a4.165 4.165 0 0 1 1.221 2.947v23.274Zm-91.667 0V37.333h58.333v20.834a4.167 4.167 0 0 0 4.167 4.166h20.833v8.334H58Zm-8.333 66.666V104h100v33.333H158V79H41.333v58.333h8.334ZM141.333 54v-4.882l-11.785-11.785h-4.881V54h16.666Zm0 108.333H58v-50h83.333v50Z"
                    fillRule="evenodd"
                    fill="currentColor"
                  ></path>
                </g>
              </svg>
            </button>

            <a className={styles.buttonDoc} href="">
              Check Final Results
            </a>
          </div>
        </div>
      </section>
    </motion.main>
  );
};

export default VoteConfirmation;
