import React, { SyntheticEvent, useState } from "react";
import styles from "./whoWeAre.module.scss";
// import video from "../../assets/video/video.mp4";
import HomeImage1 from "../../assets/images/whoWeAre/services-img1.webp";
import HomeImage2 from "../../assets/images/whoWeAre/services-img2.webp";
import HomeImage3 from "../../assets/images/whoWeAre/services-img3.webp";
import HomeImage4 from "../../assets/images/whoWeAre/services-img4.webp";
import LinkedIn from "../../assets/images/whoWeAre/linkedIn.webp";
import Banner from "../../components/Banner/Banner";
import SignUpButton from "../../components/SignUpButton/SignUpButton";
import DemoAccountModal from "../../components/DemoAccountModal/DemoAccountModal";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";

const WhoWeAre: React.FC = () => {
  const [showDemoAccountModal, setShowDemoAccountModal] =
    useState<boolean>(false);

  const handleShowDemoAccountModal = (e: SyntheticEvent) => {
    e.preventDefault();
    setShowDemoAccountModal(true);
  };

  const handleCloseDemoAccountModal = () => setShowDemoAccountModal(false);

  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Who We Are`);

  const bannerTitle = "Who We Are";
  const bannerDescription = "Our Purpose. Our Story. Our Team.";

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <Banner title={bannerTitle} description={bannerDescription} />

      <section className={styles.services}>
        <div className={styles.servicesItemWrap}>
          <div className={styles.servicesImageWrap}>
            <img src={HomeImage1} alt="services-1" />
          </div>
          <div className={styles.servicesInfoWrap}>
            <div className={styles.servicesInfoWrapItem}>
              <h3>Our Purpose</h3>
              <p className={styles.servicesInfoDescItem}>
                At ClearVote, we believe that <span>voting</span> - whether at
                public, private or corporate elections - is one of the most
                precious rights in our societies.
              </p>
              <p className={styles.servicesInfoDescItem}>
                We are also convinced that new technologies such as Blockchain
                are there to reinforce vote security, transparency and
                engagement.
              </p>
              <p className={styles.servicesInfoDescItem}>
                <span>Participation is the key</span>, yet it appears that at
                cooperate level, only <span>3 out of 10 shareholders</span> give
                their voice during a company election.* This is low.
              </p>
              <p className={styles.servicesInfoDescItem}>
                Our mission is to help large and small organizations to offer a{" "}
                <span>reinvented and rewarding</span> digital voting experience
                to their stakeholders while ensuring the highest standards of
                security and transparency, thanks to our technology.
              </p>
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
              <h3>Our Story</h3>

              <p className={styles.servicesInfoDescItem}>
                How did we there get there? ClearVote started as an Executive
                MBA Thesis project from two lifelong learners execs who met at
                the University of Zurich in 2021. After months of research,
                interviews and academic support, we realized that voters and
                organizations deserve a much more secure, transparent engaging
                solution... and we decided to jump from the theory to the
                business practice. ClearVote was born!
              </p>
            </div>
          </div>
        </div>

        {/* == */}
        <div className={styles.servicesItemWrap}>
          <div className={styles.servicesImageWrap}>
            <img
              className={styles.servicesImage1}
              src={HomeImage3}
              alt="services-3"
            />
            <img
              className={styles.servicesImage2}
              src={HomeImage4}
              alt="services-3"
            />
          </div>
          <div className={styles.servicesInfoWrap}>
            <div className={styles.servicesInfoWrapItem}>
              <h3>Our Team</h3>
              <div className={styles.servicesInfoDescWrap}>
                <p className={styles.servicesInfoDesc}>
                  Enrique Indacochea Hoyle, EMBA- Co-Founder & Managing Director
                </p>
                <a
                  href="https://www.linkedin.com/in/enriqueindacocheahoyle/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={LinkedIn} alt="linkedIn" />
                </a>
              </div>
              <p className={styles.servicesInfoDescItem}>
                Enrique is digital executive and entrepreneur with more than
                16years of experience in the industry at EMEA, LATAM and APAC
                level. Before co-founding ClearVote, Enrique has already created
                another digital platform (
                <span>
                  <a href="https://www.yogaclass.online/" target="_blank">
                    YogaClass
                  </a>
                </span>
                ) and led the digital businesses of large retailers and
                e-merchants such as Manor, FNAC-Darty or Lastminute.com. He is
                also a Yahoo! alumni. In 2022, Enrique graduated from an
                Executive MBA at the University of Zurich (UZH), where the idea
                of ClearVote sparked!
              </p>
              <div className={styles.servicesInfoDescWrap}>
                <p className={styles.servicesInfoDesc}>
                  Yaw Donkoh, CISSP, EMBA - Co-Founder & Non-Executive Director
                  & Advisor
                </p>
                <a
                  href="https://www.linkedin.com/in/yawdonkoh/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={LinkedIn} alt="linkedIn" />
                </a>
              </div>
              <p className={styles.servicesInfoDescItem}>
                Yaw is a Senior Cybersecurity, Risk management, Data Protection
                and Digital Transformation expert currently based in
                Switzerland. He has over 15 years of progressive global
                experience across Digital Transformation, IT Governance,
                Compliance, Information Privacy and Security. Yaw graduated from
                an Executive MBA at the University of Zurich (UZH)
              </p>
            </div>
          </div>
          <div className={styles.servicesImageWrapMobile}>
            <img
              className={styles.servicesImage2Mobile}
              src={HomeImage4}
              alt="services-3"
            />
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

export default WhoWeAre;
