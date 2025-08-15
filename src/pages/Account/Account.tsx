import React, { SyntheticEvent, useEffect, useMemo, useState } from "react";
import styles from "./account.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { useForm } from "react-hook-form";
import { Popover, notification } from "antd";
import AccountModal from "../../components/AccountModal/AccountModal.tsx";
import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { fetchUserDataThunk, updateUserDataThunk } from "../../services/redux/reducers/user/actions.ts";
import { ResponseUserData } from "../../services/api/user/types.ts";
import { NotificationPlacement } from "antd/es/notification/interface";
import Snackbar from "../../components/Snackbar/Snackbar.tsx";
import { PAY_STATUS } from "../../services/api/tiers/types.ts";
import { useLocation } from "react-router-dom";

const Account: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | My Account`);

  const queryParams = useLocation().search

  const { data } = useAppSelector(state => state.user);
  const dispatch = useAppDispatch();

  const [showAccountModal, setShowAccountModal] = useState<boolean>(false);

  const status = useMemo(() => queryParams?.slice(1), [queryParams]);

  const [api, contextHolder] = notification.useNotification();

  const openNotification = (placement: NotificationPlacement, message: string) => {
    api.info({
      message,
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

  const handleShowAccountModal = (e: SyntheticEvent) => {
    e.preventDefault();
    setShowAccountModal(true);
  };

  const handleCloseAccountModal = () => setShowAccountModal(false);

  const {
    register,
    handleSubmit,
    // formState: { errors },
    // reset
  } = useForm<ResponseUserData>({
    defaultValues: {
      first_name: data?.first_name ?? '',
      last_name: data?.last_name ?? '',
      mobile_number: data?.mobile_number ?? '',
      display_name: data?.display_name ?? '',
      email: data.email ?? ''
    }
  });

  const onSubmit = async (data: ResponseUserData) => {
    const response = await dispatch(updateUserDataThunk(data)); 
    if (updateUserDataThunk.fulfilled.match(response)) {
        openNotification('top', 'Success');
    }else {
      handleErrorResponse(response.payload);
    }
  };

  const isTrue: boolean = true;

  const content = (
    <div className={styles.form__info}>
      <p>It's private, only you can see it</p>
    </div>
  );

  // const handleResetForm = () => {
  //   reset(data);
  // }

  useEffect(() => {
    dispatch(fetchUserDataThunk());
  }, [dispatch]);


  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      {Boolean(queryParams) && ([PAY_STATUS.success, PAY_STATUS.failure].includes(status as PAY_STATUS)) &&  <Snackbar type={status === PAY_STATUS.success ? 'success' : 'error'}/>}
      <section className={styles.account}>
        <div className="container">
          <div className={styles.accountWrapper}>
            <form
              className={styles.account__form}
              onSubmit={(e) => {
                e.preventDefault()
              }}
            >
              <div className={styles.account__formHeader}>
                <div className={styles.titleWrapper}>
                  <h2>My Account</h2>
                  <p>View and edit your personal info below.</p>
                </div>
                <div className={styles.buttonWrapper}>
                  {/* <button onClick={handleResetForm} className={styles.discard}>
                    Discard
                  </button> */}
                  <button type="submit" onClick={handleSubmit(onSubmit)} className={styles.update}>
                    Update Info
                  </button>
                </div>
              </div>
              <div className={styles.account__displayInfo}>
                <h3>Display Info</h3>
                <p>Your profile card is visible to all members of this site</p>
                <div className={styles.form__inputWrapperLeftRight}>
                  <div className={styles.form__inputWrapper}>
                    <label className={styles.form__label}>Display Name</label>
                    <input
                      className={styles.form__input}
                      type="text"
                      {...register("display_name")}
                    />
                  </div>
                  {/* <div className={styles.form__inputWrapper}>
                    <label className={styles.form__label}>Title</label>
                    <input
                      className={styles.form__input}
                      type="text"
                      {...register("title", {})}
                    />
                  </div> */}
                </div>
              </div>
              <div className={styles.account__accountContent}>
                <h2>Account</h2>
                <p className={styles.accountContentDesc}>
                  Update your personal information.
                </p>

                <span className={styles.accountContentEmailTitle}>
                  Login Email:
                </span>
                <p className={styles.accountContentEmail}>{data.email}</p>
                <span className={styles.accountContentChanged}>
                  Your Login email can't be changed
                </span>
                <div className={styles.form__inputWrapperLeftRight}>
                  <div className={styles.form__inputWrapper}>
                    <label className={styles.form__label}>First Name</label>
                    <div className={styles.form__inputWrapPrivate}>
                      <input
                        className={styles.form__input}
                        type="text"
                        {...register("first_name", {})}
                      />
                      {isTrue ? (
                        <Popover content={content}>
                          <svg
                            className={styles.form__lock}
                            onClick={handleShowAccountModal}
                            width="14px"
                            height="16px"
                            viewBox="0 0 14 16"
                          >
                            <g stroke="none" fill="none">
                              <g
                                transform="translate(-5.000000, -4.000000)"
                                fill="currentColor"
                              >
                                <path d="M12,4 C14.6887547,4 16.8818181,6.12230671 16.9953805,8.78311038 L17,9 L17,11 L19,11 L19,20 L5,20 L5,11 L7,11 L7,9 C7,6.23857625 9.23857625,4 12,4 Z M12,5 C9.85780461,5 8.10892112,6.68396847 8.00489531,8.80035966 L8,9 L8,11 L16,11 L16,9 C16,6.790861 14.209139,5 12,5 Z"></path>
                              </g>
                            </g>
                          </svg>
                        </Popover>
                      ) : (
                        <Popover content={content}>
                          <svg
                            className={styles.form__unLock}
                            onClick={handleShowAccountModal}
                            width="16px"
                            height="16px"
                            viewBox="0 0 16 16"
                          >
                            <g stroke="none" fill="none">
                              <g
                                transform="translate(-4.000000, -4.000000)"
                                fill="currentColor"
                              >
                                <path d="M12,4 C16.418278,4 20,7.581722 20,12 C20,16.418278 16.418278,20 12,20 C7.581722,20 4,16.418278 4,12 C4,7.581722 7.581722,4 12,4 Z M12,5 C10.9423003,5 9.93939106,5.23458625 9.04046285,5.65456831 L9.07073243,5.60703695 C8.90854315,5.82887529 8.88449285,6.20073326 8.97858113,6.91848767 L9.09002078,7.7052233 C9.23714966,8.8592545 9.15269084,9.34716904 8.55731295,9.76497502 C7.58500909,10.4472885 6.80232749,9.94827386 5.89597691,8.71024064 L5.85253603,8.64929669 C5.30896223,9.64446869 5,10.7861533 5,12 C5,12.6381923 5.08540451,13.2564372 5.24540796,13.8439294 L5.3111221,13.9126097 C5.87283179,14.5477704 6.52044229,14.6497951 7.19786165,13.9566872 L7.31103127,13.833762 C8.8805069,12.0297355 11.479467,13.4397825 10.7747151,16.1157945 L10.7201316,16.3045225 C10.5096227,16.9731181 10.4553417,17.4378239 10.4908663,17.899143 L10.5525212,18.4496271 C10.5665517,18.5883867 10.5717751,18.7215123 10.5665508,18.8524216 C11.0290073,18.9493633 11.5085902,19 12,19 C15.7780379,19 18.8570173,16.0069749 18.9951617,12.2627012 C18.5558715,12.5588016 18.167187,12.8157615 17.8181215,13.2373385 L17.731789,13.3541464 L17.731789,13.3541464 L17.6287522,13.5111038 L17.6287522,13.5111038 L17.3750656,13.9118027 L17.3750656,13.9118027 L17.2256655,14.1387121 L17.2256655,14.1387121 L17.0620607,14.3721066 C16.4937312,15.1515458 15.6990716,15.8988032 14.7822291,15.2111982 C14.6752761,15.1309866 14.569052,14.9683629 14.4588257,14.764682 L14.2898933,14.4335371 L14.2898933,14.4335371 L14.1114093,14.0718226 C13.9577072,13.7662722 13.7903595,13.461187 13.6001259,13.2373385 C13.3528222,12.9463355 13.0876054,12.6775399 12.8044753,12.4309518 L12.5153743,12.1917662 C11.3128476,11.2084983 10.9570719,10.5857016 11.5997052,9.55727333 C11.7694214,9.28567069 11.9497366,9.06464 12.2581875,8.76279083 L12.5153875,8.51919752 L12.5153875,8.51919752 L12.8316574,8.23297944 L13.6001259,7.55171988 C14.5068141,6.72576418 14.8806611,6.20567047 14.8578963,5.74536708 L14.8306669,5.59556756 L14.8306669,5.59556756 C13.9661058,5.21302919 13.0079307,5 12,5 Z"></path>
                              </g>
                            </g>
                          </svg>
                        </Popover>
                      )}
                    </div>
                  </div>
                  <div className={styles.form__inputWrapper}>
                    <label className={styles.form__label}>Last Name</label>
                    <div className={styles.form__inputWrapPrivate}>
                      <input
                        className={styles.form__input}
                        type="text"
                        {...register("last_name", {})}
                      />
                      {isTrue ? (
                        <Popover content={content}>
                          <svg
                            className={styles.form__lock}
                            onClick={handleShowAccountModal}
                            width="14px"
                            height="16px"
                            viewBox="0 0 14 16"
                          >
                            <g stroke="none" fill="none">
                              <g
                                transform="translate(-5.000000, -4.000000)"
                                fill="currentColor"
                              >
                                <path d="M12,4 C14.6887547,4 16.8818181,6.12230671 16.9953805,8.78311038 L17,9 L17,11 L19,11 L19,20 L5,20 L5,11 L7,11 L7,9 C7,6.23857625 9.23857625,4 12,4 Z M12,5 C9.85780461,5 8.10892112,6.68396847 8.00489531,8.80035966 L8,9 L8,11 L16,11 L16,9 C16,6.790861 14.209139,5 12,5 Z"></path>
                              </g>
                            </g>
                          </svg>
                        </Popover>
                      ) : (
                        <Popover content={content}>
                          <svg
                            className={styles.form__unLock}
                            onClick={handleShowAccountModal}
                            width="16px"
                            height="16px"
                            viewBox="0 0 16 16"
                          >
                            <g stroke="none" fill="none">
                              <g
                                transform="translate(-4.000000, -4.000000)"
                                fill="currentColor"
                              >
                                <path d="M12,4 C16.418278,4 20,7.581722 20,12 C20,16.418278 16.418278,20 12,20 C7.581722,20 4,16.418278 4,12 C4,7.581722 7.581722,4 12,4 Z M12,5 C10.9423003,5 9.93939106,5.23458625 9.04046285,5.65456831 L9.07073243,5.60703695 C8.90854315,5.82887529 8.88449285,6.20073326 8.97858113,6.91848767 L9.09002078,7.7052233 C9.23714966,8.8592545 9.15269084,9.34716904 8.55731295,9.76497502 C7.58500909,10.4472885 6.80232749,9.94827386 5.89597691,8.71024064 L5.85253603,8.64929669 C5.30896223,9.64446869 5,10.7861533 5,12 C5,12.6381923 5.08540451,13.2564372 5.24540796,13.8439294 L5.3111221,13.9126097 C5.87283179,14.5477704 6.52044229,14.6497951 7.19786165,13.9566872 L7.31103127,13.833762 C8.8805069,12.0297355 11.479467,13.4397825 10.7747151,16.1157945 L10.7201316,16.3045225 C10.5096227,16.9731181 10.4553417,17.4378239 10.4908663,17.899143 L10.5525212,18.4496271 C10.5665517,18.5883867 10.5717751,18.7215123 10.5665508,18.8524216 C11.0290073,18.9493633 11.5085902,19 12,19 C15.7780379,19 18.8570173,16.0069749 18.9951617,12.2627012 C18.5558715,12.5588016 18.167187,12.8157615 17.8181215,13.2373385 L17.731789,13.3541464 L17.731789,13.3541464 L17.6287522,13.5111038 L17.6287522,13.5111038 L17.3750656,13.9118027 L17.3750656,13.9118027 L17.2256655,14.1387121 L17.2256655,14.1387121 L17.0620607,14.3721066 C16.4937312,15.1515458 15.6990716,15.8988032 14.7822291,15.2111982 C14.6752761,15.1309866 14.569052,14.9683629 14.4588257,14.764682 L14.2898933,14.4335371 L14.2898933,14.4335371 L14.1114093,14.0718226 C13.9577072,13.7662722 13.7903595,13.461187 13.6001259,13.2373385 C13.3528222,12.9463355 13.0876054,12.6775399 12.8044753,12.4309518 L12.5153743,12.1917662 C11.3128476,11.2084983 10.9570719,10.5857016 11.5997052,9.55727333 C11.7694214,9.28567069 11.9497366,9.06464 12.2581875,8.76279083 L12.5153875,8.51919752 L12.5153875,8.51919752 L12.8316574,8.23297944 L13.6001259,7.55171988 C14.5068141,6.72576418 14.8806611,6.20567047 14.8578963,5.74536708 L14.8306669,5.59556756 L14.8306669,5.59556756 C13.9661058,5.21302919 13.0079307,5 12,5 Z"></path>
                              </g>
                            </g>
                          </svg>
                        </Popover>
                      )}
                    </div>
                  </div>
                  <div className={styles.form__inputWrapper}>
                    <label className={styles.form__label}>Email *</label>
                    <div className={styles.form__inputWrapPrivate}>
                      <input
                        className={styles.form__input}
                        type="text"
                        disabled
                        {...register("email", {
                          required: true,
                          pattern: /^[\w.]+@\w+\.\w+/i,
                        })}
                      />
                      {isTrue ? (
                        <Popover content={content}>
                          <svg
                            className={styles.form__lock}
                            onClick={handleShowAccountModal}
                            width="14px"
                            height="16px"
                            viewBox="0 0 14 16"
                          >
                            <g stroke="none" fill="none">
                              <g
                                transform="translate(-5.000000, -4.000000)"
                                fill="currentColor"
                              >
                                <path d="M12,4 C14.6887547,4 16.8818181,6.12230671 16.9953805,8.78311038 L17,9 L17,11 L19,11 L19,20 L5,20 L5,11 L7,11 L7,9 C7,6.23857625 9.23857625,4 12,4 Z M12,5 C9.85780461,5 8.10892112,6.68396847 8.00489531,8.80035966 L8,9 L8,11 L16,11 L16,9 C16,6.790861 14.209139,5 12,5 Z"></path>
                              </g>
                            </g>
                          </svg>
                        </Popover>
                      ) : (
                        <Popover content={content}>
                          <svg
                            className={styles.form__unLock}
                            onClick={handleShowAccountModal}
                            width="16px"
                            height="16px"
                            viewBox="0 0 16 16"
                          >
                            <g stroke="none" fill="none">
                              <g
                                transform="translate(-4.000000, -4.000000)"
                                fill="currentColor"
                              >
                                <path d="M12,4 C16.418278,4 20,7.581722 20,12 C20,16.418278 16.418278,20 12,20 C7.581722,20 4,16.418278 4,12 C4,7.581722 7.581722,4 12,4 Z M12,5 C10.9423003,5 9.93939106,5.23458625 9.04046285,5.65456831 L9.07073243,5.60703695 C8.90854315,5.82887529 8.88449285,6.20073326 8.97858113,6.91848767 L9.09002078,7.7052233 C9.23714966,8.8592545 9.15269084,9.34716904 8.55731295,9.76497502 C7.58500909,10.4472885 6.80232749,9.94827386 5.89597691,8.71024064 L5.85253603,8.64929669 C5.30896223,9.64446869 5,10.7861533 5,12 C5,12.6381923 5.08540451,13.2564372 5.24540796,13.8439294 L5.3111221,13.9126097 C5.87283179,14.5477704 6.52044229,14.6497951 7.19786165,13.9566872 L7.31103127,13.833762 C8.8805069,12.0297355 11.479467,13.4397825 10.7747151,16.1157945 L10.7201316,16.3045225 C10.5096227,16.9731181 10.4553417,17.4378239 10.4908663,17.899143 L10.5525212,18.4496271 C10.5665517,18.5883867 10.5717751,18.7215123 10.5665508,18.8524216 C11.0290073,18.9493633 11.5085902,19 12,19 C15.7780379,19 18.8570173,16.0069749 18.9951617,12.2627012 C18.5558715,12.5588016 18.167187,12.8157615 17.8181215,13.2373385 L17.731789,13.3541464 L17.731789,13.3541464 L17.6287522,13.5111038 L17.6287522,13.5111038 L17.3750656,13.9118027 L17.3750656,13.9118027 L17.2256655,14.1387121 L17.2256655,14.1387121 L17.0620607,14.3721066 C16.4937312,15.1515458 15.6990716,15.8988032 14.7822291,15.2111982 C14.6752761,15.1309866 14.569052,14.9683629 14.4588257,14.764682 L14.2898933,14.4335371 L14.2898933,14.4335371 L14.1114093,14.0718226 C13.9577072,13.7662722 13.7903595,13.461187 13.6001259,13.2373385 C13.3528222,12.9463355 13.0876054,12.6775399 12.8044753,12.4309518 L12.5153743,12.1917662 C11.3128476,11.2084983 10.9570719,10.5857016 11.5997052,9.55727333 C11.7694214,9.28567069 11.9497366,9.06464 12.2581875,8.76279083 L12.5153875,8.51919752 L12.5153875,8.51919752 L12.8316574,8.23297944 L13.6001259,7.55171988 C14.5068141,6.72576418 14.8806611,6.20567047 14.8578963,5.74536708 L14.8306669,5.59556756 L14.8306669,5.59556756 C13.9661058,5.21302919 13.0079307,5 12,5 Z"></path>
                              </g>
                            </g>
                          </svg>
                        </Popover>
                      )}
                    </div>
                  </div>
                  <div className={styles.form__inputWrapper}>
                    <label className={styles.form__label}>Phone</label>
                    <div className={styles.form__inputWrapPrivate}>
                      <input
                        className={styles.form__input}
                        type="tel"
                        {...register("mobile_number", {})}
                      />
                      {isTrue ? (
                        <Popover content={content}>
                          <svg
                            className={styles.form__lock}
                            onClick={handleShowAccountModal}
                            width="14px"
                            height="16px"
                            viewBox="0 0 14 16"
                          >
                            <g stroke="none" fill="none">
                              <g
                                transform="translate(-5.000000, -4.000000)"
                                fill="currentColor"
                              >
                                <path d="M12,4 C14.6887547,4 16.8818181,6.12230671 16.9953805,8.78311038 L17,9 L17,11 L19,11 L19,20 L5,20 L5,11 L7,11 L7,9 C7,6.23857625 9.23857625,4 12,4 Z M12,5 C9.85780461,5 8.10892112,6.68396847 8.00489531,8.80035966 L8,9 L8,11 L16,11 L16,9 C16,6.790861 14.209139,5 12,5 Z"></path>
                              </g>
                            </g>
                          </svg>
                        </Popover>
                      ) : (
                        <Popover content={content}>
                          <svg
                            className={styles.form__unLock}
                            onClick={handleShowAccountModal}
                            width="16px"
                            height="16px"
                            viewBox="0 0 16 16"
                          >
                            <g stroke="none" fill="none">
                              <g
                                transform="translate(-4.000000, -4.000000)"
                                fill="currentColor"
                              >
                                <path d="M12,4 C16.418278,4 20,7.581722 20,12 C20,16.418278 16.418278,20 12,20 C7.581722,20 4,16.418278 4,12 C4,7.581722 7.581722,4 12,4 Z M12,5 C10.9423003,5 9.93939106,5.23458625 9.04046285,5.65456831 L9.07073243,5.60703695 C8.90854315,5.82887529 8.88449285,6.20073326 8.97858113,6.91848767 L9.09002078,7.7052233 C9.23714966,8.8592545 9.15269084,9.34716904 8.55731295,9.76497502 C7.58500909,10.4472885 6.80232749,9.94827386 5.89597691,8.71024064 L5.85253603,8.64929669 C5.30896223,9.64446869 5,10.7861533 5,12 C5,12.6381923 5.08540451,13.2564372 5.24540796,13.8439294 L5.3111221,13.9126097 C5.87283179,14.5477704 6.52044229,14.6497951 7.19786165,13.9566872 L7.31103127,13.833762 C8.8805069,12.0297355 11.479467,13.4397825 10.7747151,16.1157945 L10.7201316,16.3045225 C10.5096227,16.9731181 10.4553417,17.4378239 10.4908663,17.899143 L10.5525212,18.4496271 C10.5665517,18.5883867 10.5717751,18.7215123 10.5665508,18.8524216 C11.0290073,18.9493633 11.5085902,19 12,19 C15.7780379,19 18.8570173,16.0069749 18.9951617,12.2627012 C18.5558715,12.5588016 18.167187,12.8157615 17.8181215,13.2373385 L17.731789,13.3541464 L17.731789,13.3541464 L17.6287522,13.5111038 L17.6287522,13.5111038 L17.3750656,13.9118027 L17.3750656,13.9118027 L17.2256655,14.1387121 L17.2256655,14.1387121 L17.0620607,14.3721066 C16.4937312,15.1515458 15.6990716,15.8988032 14.7822291,15.2111982 C14.6752761,15.1309866 14.569052,14.9683629 14.4588257,14.764682 L14.2898933,14.4335371 L14.2898933,14.4335371 L14.1114093,14.0718226 C13.9577072,13.7662722 13.7903595,13.461187 13.6001259,13.2373385 C13.3528222,12.9463355 13.0876054,12.6775399 12.8044753,12.4309518 L12.5153743,12.1917662 C11.3128476,11.2084983 10.9570719,10.5857016 11.5997052,9.55727333 C11.7694214,9.28567069 11.9497366,9.06464 12.2581875,8.76279083 L12.5153875,8.51919752 L12.5153875,8.51919752 L12.8316574,8.23297944 L13.6001259,7.55171988 C14.5068141,6.72576418 14.8806611,6.20567047 14.8578963,5.74536708 L14.8306669,5.59556756 L14.8306669,5.59556756 C13.9661058,5.21302919 13.0079307,5 12,5 Z"></path>
                              </g>
                            </g>
                          </svg>
                        </Popover>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.account__formHeader}>
                <div className={styles.titleWrapper}></div>
                <div className={styles.buttonWrapper}>
                  {/* <button onClick={handleResetForm} className={styles.discard}>
                    Discard
                  </button> */}
                  <button type="submit" onClick={handleSubmit(onSubmit)} className={styles.update}>
                    Update Info
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
      <AccountModal
        isOpenPopup={showAccountModal}
        handleClosePopup={handleCloseAccountModal}
      />
      {contextHolder}
    </motion.main>
  );
};

export default Account;
