import React, { useEffect } from "react";
import styles from "./redeemDetail.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { createRewardThunk, fetchRewardDetailsDataThunk } from "../../services/redux/reducers/rewards/actions.ts";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { notification } from "antd";
import { NotificationPlacement } from "antd/es/notification/interface";

const RedeemDetail: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Redeem`);
  const { id } = useParams();

  const { register, handleSubmit, formState: { errors }, } = useForm();

  const { loading, detailsData } = useAppSelector((state) => state.rewards);

  const dispatch = useAppDispatch();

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

  const onSubmit = async (data: { [key: string]: string }) => {
    if(id) {
      const response = await dispatch(createRewardThunk({id: +id, request: data}));
      if (createRewardThunk.fulfilled.match(response)) {
          openNotification('top', 'Success');
      }else {
        handleErrorResponse(response.payload);
      }
    }
  };

  useEffect(() => {
    if (id) {
      dispatch(fetchRewardDetailsDataThunk(+id));
    }
  }, [id, dispatch]);

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={styles.content}>
        <div className="container">
          <div className={styles.contentWrap}>
            <h2 className={styles.title}>Redeem {detailsData?.price} USDC</h2>
            {loading ? 'Loading...' : (
              detailsData.has_input ? <>
                <form
                  className={styles.account__form}
                  onSubmit={handleSubmit(onSubmit)}
                >
                  {
                    detailsData?.action_args?.map((input, i) => (
                      <div key={`${input}-${i}`} className={styles.form__inputWrapper}>
                        <label className={styles.form__label}>{input}</label>
                        <div className={styles.form__inputWrapPrivate}>
                          <input
                            className={`${styles.form__input} ${errors[input] ? styles.form__input_error : ''}`}
                            type="text"
                            {...register(input, {
                              required: true,
                            })}
                          />
                        </div>
                      </div>
                    ))
                  }

                  <div className={styles.account__formHeader}>
                    <div className={styles.buttonWrapper}>
                      <button
                        className={styles.update}
                      >
                        Redeem
                      </button>
                    </div>
                  </div>
                </form>
              </> : <></>
            )}
          </div>
        </div>
        {contextHolder}
      </section>
    </motion.main>
  );
};

export default RedeemDetail;
