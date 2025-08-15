import React, { useState, useEffect, SyntheticEvent } from "react";
import styles from "./home.module.scss";
import HomeImage1 from "../../assets/images/home/home-img1.jpg";
import HomeImage2 from "../../assets/images/home/home-img2.webp";
import HomeImage3 from "../../assets/images/home/home-img3.webp";
import HomeImage4 from "../../assets/images/home/home-img4.webp";
import HomeImage5 from "../../assets/images/home/home-img5.webp";
import SignUpButton from "../../components/SignUpButton/SignUpButton";
import DemoAccountModal from "../../components/DemoAccountModal/DemoAccountModal";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";

const Home: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Blockchain-powered Digital Voting. Just Clear`);

  const [anchorTargetVotes, setAnchorTargetVotes] =
    useState<HTMLElement | null>(null);
  const [anchorTargetOrganisations, setAnchorTargetOrganisations] =
    useState<HTMLElement | null>(null);
  const [showDemoAccountModal, setShowDemoAccountModal] =
    useState<boolean>(false);

  useEffect(() => {
    setAnchorTargetVotes(document.getElementById("id3"));
  }, []);

  useEffect(() => {
    setAnchorTargetOrganisations(document.getElementById("id1"));
  }, []);

  const handleShowDemoAccountModal = (e: SyntheticEvent) => {
    e.preventDefault();
    setShowDemoAccountModal(true);
  };

  const handleCloseDemoAccountModal = () => setShowDemoAccountModal(false);

  const handleVotes = (event: SyntheticEvent) => {
    event.preventDefault();
    if (anchorTargetVotes) {
      anchorTargetVotes.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleOrganisations = (event: SyntheticEvent) => {
    event.preventDefault();
    if (anchorTargetOrganisations) {
      anchorTargetOrganisations.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={styles.header}>
        <div className={styles.headerOverlay}></div>
        <div className={styles.headerDecorWrap}>
          <div className={styles.headerDecorItem1}></div>

          <div className={styles.headerDecorItem2}>
            <svg
              className={styles.headerDecorSVG}
              preserveAspectRatio="none"
              data-bbox="0 91 1920 209"
              viewBox="0 91 1920 209"
              height="100%"
              width="100%"
              data-type="shape"
              fill="currentColor"
            >
              <defs>
                <style></style>
              </defs>
              <g>
                <path d="M1920 291C1656.8 169.2 1323.3 91 960 91S262.5 169.2 0 291v9h1920v-9z" />
              </g>
            </svg>
          </div>
        </div>
        <div className="container">
          <div className={styles.headerTitleWrap}>
            <h1>
              Digital Voting. <br /> Secured. Transparent. Engaging.
            </h1>
            <p>Just Clear. Online Voting powered by Blockchain Technologies.</p>
            <p>Voters Valued & Rewarded. Vote Integrity Ensured.</p>
          </div>
          <div className={styles.headerActionWrap}>
            <h3>Want to discover how?</h3>
            <div className={styles.headerActionAnchors}>
              <a href="#" onClick={handleVotes}>
                <span>Voters</span>
                <svg
                  className={styles.iconRight}
                  fill="currentColor"
                  width="800px"
                  height="800px"
                  viewBox="-77 0 512 512"
                >
                  <title>right</title>
                  <path d="M98 460L64 426 227 262 64 98 98 64 294 262 98 460Z" />
                </svg>
              </a>
              <a href="#" onClick={handleOrganisations}>
                <span>Organizations</span>
                <svg
                  className={styles.iconRight}
                  fill="currentColor"
                  width="800px"
                  height="800px"
                  viewBox="-77 0 512 512"
                >
                  <title>right</title>
                  <path d="M98 460L64 426 227 262 64 98 98 64 294 262 98 460Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.services}>
        <div id="id1" className={styles.servicesItemWrap}>
          <div className={styles.servicesImageWrap}>
            <img src={HomeImage1} alt="services-1" />
          </div>
          <div className={styles.servicesInfoWrap}>
            <div className={styles.servicesInfoWrapItem}>
              <h3>ENGAGE WITH YOUR VOTERS</h3>
              <p className={styles.servicesInfoDesc}>
                Delight your voters, they are more than a voice.
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    <span>Communicate</span> easily & directly with your
                    <span>community</span>, before, during and after the vote.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Instill <span>trust</span>.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    <span>Reward</span> voters <span>w</span>ith the ClearVote's{" "}
                    <span>Vote2Earn™</span> feature
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Encourage continuous <span>community feedback</span>.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* == */}
        <div className={styles.servicesItemWrap}>
          <div className={styles.servicesImageWrap}>
            <img src={HomeImage2} alt="services-2" />
          </div>
          <div className={styles.servicesInfoWrap}>
            <div className={styles.servicesInfoWrapItem}>
              <h3>TRANSFORM YOUR VOTERS INTO AMBASSADORS</h3>

              <p className={styles.servicesInfoDescItem}>
                Highly engaged voters will be the best advocates of your
                organization:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Increase the <span>voter participation rate</span>
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Collect more meaningful and{" "}
                    <span>representative results</span>
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Improve your <span>reputation</span>
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Increase <span>stakeholders loyalty</span>
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* == */}
        <div id="id3" className={styles.servicesItemWrap}>
          <div className={styles.servicesImageWrap}>
            <img src={HomeImage3} alt="services-3" />
          </div>
          <div className={styles.servicesInfoWrap}>
            <div className={styles.servicesInfoWrapItem}>
              <h3>VOTE SECURELY</h3>
              <p className={styles.servicesInfoDesc}>
                Cast your vote in full security and anonymity.
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    The identity of each participant is verified and protected.
                    Your vote remains secret.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Every vote is validated through ClearVote' cryptographic
                    components powered by blockchain technologies.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* == */}
        <div className={styles.servicesItemWrap}>
          <div className={styles.servicesImageWrap}>
            <img src={HomeImage4} alt="services-4" />
          </div>
          <div className={styles.servicesInfoWrap}>
            <div className={styles.servicesInfoWrapItem}>
              <h3>TRANSPARENT RESULTS</h3>
              <p className={styles.servicesInfoDesc}>Don't trust, verify.</p>
              <p className={styles.servicesInfoDescItem}>
                Access to traceable and self-verifiable results:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    ClearVote's distributed ledger tracks all changes on the
                    blockchain and ensures votes cannot be altered or
                    manipulated.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Every participant can access voting records and self-verify
                    the integrity of the results.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* == */}
        <div className={styles.servicesItemWrap}>
          <div className={styles.servicesImageWrap}>
            <img src={HomeImage5} alt="services-5" />
          </div>
          <div className={styles.servicesInfoWrap}>
            <div className={styles.servicesInfoWrapItem}>
              <h3>CRYSTAL CLEAR VOTING EXPERIENCE</h3>

              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Pre-vote documentation can be complex or time consuming. Our
                    <span>AI proxy advisor</span> will be there to assist you
                    and provide recommendations.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Every time you vote, you are <span>rewarded</span> with
                    ClearVote PointsTM. exchangeable against different kind of
                    perks: e.g. stocks from your favorite company, merchandise,
                    in-person attendance at annual meetings and more...
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Access Annual Meetings in real time from everywhere
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* == */}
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

export default Home;
