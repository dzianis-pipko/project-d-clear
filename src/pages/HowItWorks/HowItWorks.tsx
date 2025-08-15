import React, { SyntheticEvent, useState } from "react";
import styles from "./howItWorks.module.scss";
import Banner from "../../components/Banner/Banner";
import SignUpButton from "../../components/SignUpButton/SignUpButton";
import DemoAccountModal from "../../components/DemoAccountModal/DemoAccountModal";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";

const HowItWorks: React.FC = () => {
  const [showDemoAccountModal, setShowDemoAccountModal] =
    useState<boolean>(false);

  const handleShowDemoAccountModal = (e: SyntheticEvent) => {
    e.preventDefault();
    setShowDemoAccountModal(true);
  };

  const handleCloseDemoAccountModal = () => setShowDemoAccountModal(false);

  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | How It Works`);

  const bannerTitle = "How it Works? Our F.A.Q";
  const bannerDescription = "We are Here to Help.";

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <Banner title={bannerTitle} description={bannerDescription} />

      <section className={styles.content}>
        <div className="container">
          <div className={styles.contentWrapper}>
            {/* == */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>How can I request a Demo?</h3>

              <p className={styles.servicesInfoDescItem}>
                For now, we are granting access to our demo on a invite-only
                basis. Interested? Request your access{" "}
                <span>
                  <a href="http://" target="_blank" rel="noopener noreferrer">
                    here
                  </a>
                </span>
              </p>
            </div>

            {/* == */}

            <div className={styles.servicesInfoWrapItem}>
              <h3>I am a voter. How can I use ClearVote to get rewards?</h3>

              <p className={styles.servicesInfoDescItem}>
                You need to follow a few simple steps.
              </p>

              <ol>
                <li>
                  <p className={styles.servicesInfoText}>
                    Sign-up to join our{" "}
                    <span>
                      <a
                        href="http://"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        waiting list
                      </a>
                    </span>
                    .
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    After being white-listed, you will receive a code so you can
                    create your ClearVote voter account in a few clicks.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    If you are a shareholder, you can use the ClearVote
                    connector to securely synchronize your shares from your
                    preferred broker(s) directly to your profile. Once complete,
                    you will be able to see all your holding stocks, which of
                    them have voting rights as well as the respective companies.
                    This is a key step prior to be eligible to receive rewards.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Once the companies you hold stock with are on-boarded on
                    ClearVote, we will notifiy you as soon as any of them start
                    a voting campaign.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Cast your vote during the polling campaign and you will be
                    rewarded with ClearVote Points (thet will be visible in your
                    account).
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    You can the redeem your point against the available perks:
                    stocks from your favorite companies, merchandise, VIP
                    in-person attendance to Annual Meeting, and more!
                  </p>
                </li>
              </ol>
            </div>
            {/* == */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>
                As a company, how can we use ClearVote and organize a vote?
              </h3>

              <p className={styles.servicesInfoDescItem}>
                During our Demo phase, and for a short period of time, every
                Organization can try ClearVote platform at <span>no cost</span>.
                The only thing we ask is feedback. How to proceed:
              </p>

              <ol>
                <li>
                  <p className={styles.servicesInfoText}>
                    Sign-up to join our
                    <span>
                      <a
                        href="http://"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        waiting list
                      </a>
                    </span>
                    .
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    When white-listed, you will receive a code so you can create
                    your ClearVote organizer account.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Once your account is configured and verified, you can
                    configure your first voting campaign. We will let you know
                    how many of our voters you can reach via ClearVote, and
                    inform then on your behalf. If you have your own voters
                    database, you can also use ClearVote to communicate with
                    your audience.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    During the voting campaign Organizers will be able to follow
                    in real time the participation rate. Every eligible
                    participant will receive a reward.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    At the end of the voting campaign, and after the votes
                    calculation, your voters will be able to see the final
                    results. This is a privileged moment to engage with them and
                    show your commitment to transparency.
                  </p>
                </li>
              </ol>
            </div>
            {/* == */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>What is ClearVote's Vote2Earn program?</h3>

              <p className={styles.servicesInfoDescItem}>
                ClearVote rewards shareholders for their loyalty through its
                Vote2Earn program. Shareholders earn ClearVote PointsTM each
                time they participate or vote on the platform. The accumulated
                points can then be used to claim perks: e.g. stocks from your
                favorite company, one-on-one meeting with the company CEO,
                merchandise, in-person VIP attendance at annual meetings and
                more...
              </p>
            </div>
            {/* == */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>I am an organization. How can I improve voter engagement?</h3>

              <p className={styles.servicesInfoDescItem}>
                Improving voter engagement is at the core of our mission.
                ClearVote is here help organizations, big and small, to offer a
                reinvented and rewarding digital voting experience while
                ensuring the highest standards of security and transparency.
              </p>
            </div>
            {/* == */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>
                How can I benefit from ClearVote's Vote2Earn rewards program?
              </h3>

              <p className={styles.servicesInfoDescItem}>
                The Vote2Earn program is open for every shareholder who has
                signed up at ClearVote and has synchronized his account with his
                preferred broker (so we know which companies are hold how many
                share for each of them). To benefit for Vote2Earn, you then just
                to vote as a shareholder during voting campaign organized by a
                company registered with us. ClearVote's Vote2Earn program will
                be included at not extra cost on every Enterprise subscription.
              </p>
            </div>
            {/* == */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>How much does it cost?</h3>

              <p className={styles.servicesInfoDescItem}>
                For voters, using ClearVote is and will remain <span>free</span>
                .
              </p>
              <p className={styles.servicesInfoDescItem}>
                Organizers can try our Demo free of charge for a short period of
                time. We will communicate accessible subscription plans.
              </p>
            </div>
            {/* == */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>How secure is my vote?</h3>

              <p className={styles.servicesInfoDescItem}>
                ClearVote is secure by design.
              </p>
              <p className={styles.servicesInfoDescItem}>
                The identity of each participant is verified and protected and
                your vote remains secret.
              </p>
              <p className={styles.servicesInfoDescItem}>
                Every vote is validated through ClearVote's cryptographic
                components powered by our blockchain.
              </p>
            </div>
            {/* == */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>
                How long does it take before I see the voting outcome? Are my
                votes traceable?
              </h3>

              <p className={styles.servicesInfoDescItem}>
                This depends on the organizer and the length of the voting
                campaign. Your vote is anonymous but traceable. Your vote can be
                verified and traced using our blockchain explorer.
              </p>
            </div>
            {/* == */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>What are the advantages of Blockchain E-voting?</h3>

              <p className={styles.servicesInfoDescItem}>
                The Advantages of Blockchain Voting Security
              </p>

              <ol>
                <li>
                  <p className={styles.servicesInfoText}>
                    Immutable and tamper-resistant: Blockchain technology uses
                    cryptographic algorithms to create a secure and unchangeable
                    record of transactions. Once a vote is recorded on the
                    blockchain, it becomes nearly impossible to alter or
                    manipulate without consensus from the entire network.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Decentralization: Blockchain-based voting systems are often
                    decentralized, meaning that the records are stored and
                    verified across multiple nodes in a network. This reduces
                    the vulnerability to a single point of failure or a
                    centralized authority controlling the process.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Transparency and auditability: Blockchain voting can provide
                    transparency by allowing participants to verify their votes
                    and ensuring that the tallying process is transparent. Each
                    vote is recorded as a transaction on the blockchain, and
                    anyone can audit the results independently.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Protection against fraud: Blockchain's cryptographic
                    features provide integrity and authenticity to each vote.
                    The use of public-private key pairs and digital signatures
                    can help ensure that only eligible voters can cast their
                    votes and prevent fraudulent activities.
                  </p>
                </li>
              </ol>
            </div>
            {/* == */}
          </div>
        </div>
      </section>

      <section className={styles.signUp}>
        <div className="container">
          <SignUpButton onClick={handleShowDemoAccountModal} />
        </div>
      </section>
      <DemoAccountModal
        isOpenPopup={showDemoAccountModal}
        handleClosePopup={handleCloseDemoAccountModal}
      />
    </motion.main>
  );
};

export default HowItWorks;
