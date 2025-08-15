import React, { useEffect, useCallback, ChangeEvent, useRef, useState } from "react";
import styles from "./createOrganizer.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../hooks/redux.ts";
import { notification } from "antd";
import { NotificationPlacement } from "antd/es/notification/interface";
import { useForm } from "react-hook-form";
import { CreateOrganizationRequest } from "../../services/api/organization/types.ts";
import { createOrganizationApi } from "../../services/api/organization/api.ts";

const CreateOrganizer: React.FC = () => {
  const initialized = useRef(false);

  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Create organizer account`);

  const navigate = useNavigate();
  const { stripeUrl } = useAppSelector(state => state.tiers)

  const [checked, setCheked] = useState(false);
  const [api, contextHolder] = notification.useNotification();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateOrganizationRequest>({
    defaultValues: {
      company_name: "",
      organization_type: "Public Limited Company" as 'public',
      country_of_registration: "",
      registration_number: "",
      vat_number: "",
      ticker_symbol: "",
      organization_website: "",
      main_contact_first_name: "",
      main_contact_surname: "",
      main_contact_business_email: "",
      main_contact_mobile_phone: "",
    }
  });

  const openNotification = useCallback((placement: NotificationPlacement, message: string) => {
    api.info({
      message: message,
      placement,
    });
  }, [api]);


  const handleErrorResponse = (error: any) => {
    if (error.response) {
      openNotification('bottom', JSON.stringify(error.response.data, null, 2).length > 500 ? `Status - ${error.response?.status} ${JSON.stringify(error.response?.data, null, 2)?.slice(0, 500)}...` : `Status - ${error.response?.status} ${JSON.stringify(error.response.data, null, 2)}` );
    } else {
      openNotification('bottom', 'An error occurred while sending the request.');
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCheked(event.target.checked);
  }

  const onSubmit = async (data: CreateOrganizationRequest) => {
    try {
      const response = await createOrganizationApi({...data, organization_type: 'public'});
      if ([200, 201].includes(response.status)) {
        window.location.replace(stripeUrl as string);
      }
    }catch (err) {
      handleErrorResponse(err);
    }
  }

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
      if (!stripeUrl) {
        openNotification('top', 'You don\'t have stripe url');
        navigate('/prices');
      }
    }

  }, [navigate, openNotification, stripeUrl]);

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={`container ${styles.container}`}>
        <h2 className={styles.title}>Organizer's Account Creation</h2>

        <p className={styles.description}>Voting security and integrity are on top of ClearVots's priorities. Before activating your account and starting your <br /> first Voting Campaign, please fill in the form below so we can verify your organization's datails</p>

        <div className={styles.content}>
          <h3 className={styles.subtitle}>Please complete the details below for the <br /> Company/Organization & the Main Contact/Organizer</h3>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.fieldsWrapper}>
              <div className={styles.fieldsTop}>

                <div className={styles.inputWrapper}>
                  <label htmlFor="company_name" className={styles.label}>Company/Organization Name</label>
                  <input id="company_name"
                    className={`${styles.input} ${errors.company_name ? styles.input_error : ''}`}
                    type="text"
                    {...register("company_name", { required: true })}
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="organization_type" className={styles.label}>Organizaton Type</label>
                  <input id="organization_type"
                    className={`${styles.input} ${errors.organization_type ? styles.input_error : ''}`}
                    type="text"
                    {...register("organization_type", { required: true })}
                    disabled
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="country_of_registration" className={styles.label}>Country of Registration</label>
                  <input id="country_of_registration"
                    className={`${styles.input} ${errors.country_of_registration ? styles.input_error : ''}`}
                    type="text"
                    {...register("country_of_registration", { required: true })}
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="registration_number" className={styles.label}>Registration Number</label>
                  <input id="registration_number"
                    type="text"
                    className={`${styles.input} ${errors.registration_number ? styles.input_error : ''}`}
                    {...register("registration_number", { required: true })}
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="vat_number" className={styles.label}>VAT Number</label>
                  <input id="vat_number"
                    type="text"
                    className={`${styles.input} ${errors.vat_number ? styles.input_error : ''}`}
                    {...register("vat_number", { required: true })}
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="organization_website" className={styles.label}>Organization Website (opional)</label>
                  <input id="organization_website"
                    type="text"
                    placeholder="Enter URL"
                    className={`${styles.input} ${errors.organization_website ? styles.input_error : ''}`}
                    {...register("organization_website")}
                  />
                </div>

              </div>

              <div className={styles.inputWrapper}>
                <label htmlFor="ticker_symbol" className={styles.label}>Ticker Symbol</label>
                <input id="ticker_symbol"
                  type="text"
                  className={`${styles.input} ${errors.ticker_symbol ? styles.input_error : ''}`}
                  {...register("ticker_symbol", { required: true })}
                />
              </div>

              <div className={styles.fieldsBottom}>

                <div className={styles.inputWrapper}>
                  <label htmlFor="main_contact_first_name" className={styles.label}>Main Contact First Name</label>
                  <input id="main_contact_first_name"
                    type="text"
                    className={`${styles.input} ${errors.main_contact_first_name ? styles.input_error : ''}`}
                    {...register("main_contact_first_name", { required: true })}
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="main_contact_surname" className={styles.label}>Main Contact Surname</label>
                  <input id="main_contact_surname"
                    type="text"
                    className={`${styles.input} ${errors.main_contact_surname ? styles.input_error : ''}`}
                    {...register("main_contact_surname", { required: true })}
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="main_contact_business_email" className={styles.label}>Main Contact Business Email</label>
                  <input id="main_contact_business_email"
                    type="text"
                    className={`${styles.input} ${errors.main_contact_business_email ? styles.input_error : ''}`}
                    {...register("main_contact_business_email", { required: true, pattern: /^[\w.]+@\w+\.\w+/i, })}
                    aria-invalid={errors.main_contact_business_email ? "true" : "false"}
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="main_contact_mobile_phone" className={styles.label}>Main Contact Mobile Phone</label>
                  <input id="main_contact_mobile_phone"
                    type="text"
                    className={`${styles.input} ${errors.main_contact_mobile_phone ? styles.input_error : ''}`}
                    {...register("main_contact_mobile_phone", { required: true })}
                  />
                </div>

              </div>
            </div>

            <label
              className={styles.radioWrapper}
            >
              <input
                className={styles.radioInput}
                type="checkbox"
                onChange={handleChange}
              />
              <span className={`${styles.radioCheckmark} ${checked ? styles.radioCheckmarkActive : ''}`}></span>
              <span className={styles.radioText}>I agree to the terms & conditions</span>
            </label>

            <button type="submit" className={`${styles.submitBtn} ${!checked ? styles.submitBtnDisabled : ''}`} disabled={!checked}>Request Account Activation & Proceed to Payment Details</button>

          </form>
        </div>

        {contextHolder}
      </section>
    </motion.main>
  );
};

export default CreateOrganizer;
