import React from "react";
import styles from "./demoAccountModalContent.module.scss";
import { useForm } from "react-hook-form";
import { notification } from "antd";
import { NotificationPlacement } from "antd/es/notification/interface";
import { RequestWaitList, waitListApi } from "../../services/api/wait-list";

interface IDemoAccountModalContent {
  onClose?: () => void;
}

const DemoAccountModalContent: React.FC<IDemoAccountModalContent> = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<RequestWaitList>();

  const [api, contextHolder] = notification.useNotification();

  const openNotification = (placement: NotificationPlacement, message: string) => {
    api.info({
      message: message,
      placement,
    });
  };

  const handleErrorResponse = (error: any) => {
    if (error.response) {
      openNotification('bottom', JSON.stringify(error.response.data, null, 2).length > 500 ? `Status - ${error.response?.status} ${JSON.stringify(error.response?.data, null, 2)?.slice(0, 500)}...` : `Status - ${error.response?.status} ${JSON.stringify(error.response.data, null, 2)}` );
    } else {
      openNotification('bottom', 'An error occurred while sending the request.');
    }
  };

  const onSignUp = async (data: RequestWaitList) => {
    try {
      const response = await waitListApi(data);
      if ([200, 201].includes(response.status)) {
        openNotification('top', `Thanks for registering to our demo. \n You will receive your code shortly!`);
        reset();
      }
    }catch (err) {
      handleErrorResponse(err);
    }
  };

  return (
    <div className={styles.modal__inner}>
      <div className={styles.modal__body}>
        <h2>Sign Up to Access our Demo</h2>
        <p>
          For now, we are accepting users on an invite-mode only. Interested?
          Please register to join our waiting list and get your invite code
        </p>
        <form className={styles.modal__form} onSubmit={handleSubmit(onSignUp)}>
          <div className={styles.form__inputWrapper}>
            <label className={styles.form__label}>Your Name</label>
            <input
              className={styles.form__input}
              type="text"
              placeholder="Your name"
              {...register("username", {})}
            />
          </div>

          <div className={styles.form__inputWrapper}>
            <label className={styles.form__label}>
              <span>
                Your Email <span>*</span>
              </span>
            </label>
            <div className={styles.form__inputButton}>
              <input
                className={`${styles.form__input} ${errors.email ? styles.form__error : ""
                  }`}
                {...register("email", {
                  required: true,
                  pattern: /^[\w.]+@\w+\.\w+/i,
                })}
                type="text"
                placeholder="Email*"
                aria-invalid={errors.email ? "true" : "false"}
              />
              <button type="submit" className={styles.form__submit}>
                Register
              </button>
            </div>
          </div>
          {/* <div className={styles.form__submitFinish}>
            <p>
              Thanks for registering to our demo. You will receive your code
              shortly!
            </p>
          </div> */}
        </form>
      </div>
      {contextHolder}
    </div>
  );
};

export default DemoAccountModalContent;
