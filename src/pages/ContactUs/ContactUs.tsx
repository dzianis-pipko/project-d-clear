import React, { SyntheticEvent, useState } from "react";
import styles from "./contactUs.module.scss";
import Banner from "../../components/Banner/Banner";
import SignUpButton from "../../components/SignUpButton/SignUpButton";
import DemoAccountModal from "../../components/DemoAccountModal/DemoAccountModal";
import { useTitle } from "../../utils/helpers.ts";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { RequestContactUs } from "../../services/api/contact-us/types.ts";
import { contactUsApi } from "../../services/api/contact-us/api.ts";
import { notification } from "antd";
import { NotificationPlacement } from "antd/es/notification/interface";

const ContactUs: React.FC = () => {
  const [showDemoAccountModal, setShowDemoAccountModal] =
    useState<boolean>(false);

  const [api, contextHolder] = notification.useNotification();

  const openNotification = (placement: NotificationPlacement, message: string) => {
    api.info({
      message,
      placement,
    });
  };

  const handleErrorResponse = (error: any) => {
    if (error.response) {
      openNotification('bottom', JSON.stringify(error.response.data, null, 2));
    } else {
      openNotification('bottom', 'An error occurred while sending the request.');
    }
  };

  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Contact Us`);

  const bannerTitle = "Any Questions? Contact Us.";
  const bannerDescription = "Let's Stay in Touch.";

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<RequestContactUs>();

  const onSubmit = async (data: RequestContactUs) => {
    try {
      const response = await contactUsApi(data);
      if ([200, 201].includes(response.status)) {
        openNotification('top', 'Success');
        reset();
      }
    } catch (error) {
      handleErrorResponse(error);
    }
  }

  const handleShowDemoAccountModal = (e: SyntheticEvent) => {
    e.preventDefault();
    setShowDemoAccountModal(true);
  };

  const handleCloseDemoAccountModal = () => setShowDemoAccountModal(false);

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <Banner title={bannerTitle} description={bannerDescription} />

      <section className={styles.contactUsSection}>
        <div className="container">
          <div className={styles.modal__formWrapper}>
            <form
              className={styles.modal__form}
              onSubmit={handleSubmit(onSubmit)}
            >
              <h2>Send Us a Message</h2>
              <div className={styles.form__inputWrapper}>
                <label className={styles.form__label}>Your Name</label>
                <input
                  className={`${styles.form__input}  ${errors.fullname ? styles.form__error : ""
                    }`}
                  type="text"
                  {...register("fullname", {required: true})}
                />
              </div>

              <div className={styles.form__inputRow}>
                <div className={styles.form__inputWrapper}>
                  <label className={styles.form__label}>
                    <span>
                      Email
                    </span>
                  </label>
                  <input
                    className={`${styles.form__input} ${errors.email ? styles.form__error : ""
                      }`}
                    {...register("email", {
                      required: true,
                      pattern: /^[\w.]+@\w+\.\w+/i,
                    })}
                    type="text"
                    aria-invalid={errors.email ? "true" : "false"}
                  />
                </div>
                <div className={styles.form__inputWrapper}>
                  <label className={styles.form__label}>Phone (optional)</label>
                  <input
                    className={`${styles.form__input} ${errors.mobile_number ? styles.form__error : ""
                      }`}
                    type="tel"
                    {...register("mobile_number")}
                  />
                </div>
              </div>
              <div className={styles.form__inputWrapper}>
                <label className={styles.form__label}>Your Message</label>
                <textarea
                  className={`${styles.form__textarea} ${errors.fullname ? styles.form__error : ""
                    }`}
                  {...register("message", {required: true})}
                />
              </div>
              <button type="submit" className={styles.form__submit}>
                Submit
              </button>
            </form>
          </div>
          <div className={styles.infoWrapper}>
            <p>Or simply drop us an Email here: </p>
            <a
              href="mailto:info@clearvote.io"
              target="_blank"
              rel="noopener noreferrer"
            >
              info@clearvote.io
            </a>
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
      {contextHolder}
    </motion.main>
  );
};

export default ContactUs;