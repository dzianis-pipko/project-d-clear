import React, { useEffect } from "react";
import styles from "./manageOrganization.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import GoBack from "../../components/GoBack/GoBack.tsx";
import ReactImageUploading, { ImageListType } from "react-images-uploading";
import { Organization } from "../../services/api/organization/types.ts";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { fetchOrganizationDataThunk, updateOrganizationDataThunk } from "../../services/redux/reducers/manageOrganization/actions.ts";
import { notification } from "antd";
import { NotificationPlacement } from "antd/es/notification/interface";

const ManageOrganization: React.FC = () => {

  const dispatch = useAppDispatch();
  const { data, loading } = useAppSelector(state => state.manageOrganization);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<Organization>({
    defaultValues: {
      company_name: data.company_name ?? '',
      address: data.address ?? '',
      phone_number: data.phone_number ?? '',
      contact_person: data.contact_person ?? '',
      email: data.email ?? '',
    }
  });
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Manage organization`);

  const [images, setImages] = React.useState<ImageListType>(() => data.logo ? [{ dataURL: data.logo }] : [{ dataURL: '' }]);

  const [api, contextHolder] = notification.useNotification();

  const openNotification = (placement: NotificationPlacement, message: string) => {
    api.info({
      message: message,
      placement,
    });
  };

  const handleErrorResponse = (error: any) => {
    if (error.response) {
      openNotification('bottom', JSON.stringify(error.response.data, null, 2).length > 500 ? `Status - ${error.response?.status} ${JSON.stringify(error.response?.data, null, 2)?.slice(0, 500)}...` : `Status - ${error.response?.status} ${JSON.stringify(error.response.data, null, 2)}`);
    } else {
      openNotification('bottom', 'An error occurred while sending the request.');
    }
  };

  const onChange = (imageList: ImageListType) => {
    setImages(imageList);
    const imageData = imageList.length > 0 ? imageList[0].file : null;
    if(imageData) {
      setValue("logo", imageData);
    }
  };

  const onSubmit = async (data: Organization) => {
    const response = await dispatch(updateOrganizationDataThunk(data));
    if (updateOrganizationDataThunk.fulfilled.match(response)) {
      openNotification('top', `Successfully updated organization`);
    } else {
      handleErrorResponse(response.payload);
    }
  }

  useEffect(() => {
    dispatch(fetchOrganizationDataThunk());
  }, [dispatch]);

  useEffect(() => {
    if (data) {
      Object.keys(data).forEach((key) => {
        if (key !== 'logo') {
          setValue(key, data[key]);
        }
      });
    }
  }, [data, setValue]);

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={`container ${styles.container}`}>
        <GoBack className={styles.goback} path="/board" />

        <h2 className={styles.title}>Manage your Organization Details</h2>

        {data.logo && <img src={data.logo} alt="logo" className={styles.logo} />}

        <p className={styles.subtitle}>Here you can add or modify your company details</p>

        <div className={styles.content}>

          {loading ? 'Loading...' : <>
            <h3 className={styles.formTitle}>Change your details</h3>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
              <div className={styles.formLeft}>
                <div className={styles.inputWrapper}>
                  <label htmlFor="company_name" className={styles.label}>Company Name</label>
                  <input id="company_name"
                    className={`${styles.input} ${errors.company_name ? styles.input__error : ''}`}
                    {...register("company_name", { required: true })}
                    type="text"
                    disabled
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="address" className={styles.label}>Address</label>
                  <input id="address"
                    className={`${styles.input} ${errors.address ? styles.input__error : ''}`}
                    {...register("address", { required: true })}
                    type="text"
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="phone" className={styles.label}>Phone</label>
                  <input id="phone"
                    className={`${styles.input}`}
                    {...register("phone_number")}
                    type="text"
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <p className={styles.label}>Logo</p>

                  <ReactImageUploading
                    multiple
                    value={images}
                    onChange={onChange}
                    maxNumber={1}
                    dataURLKey="data_url"
                  >
                    {({
                      imageList,
                      onImageUpload,
                      onImageRemoveAll,
                      dragProps,
                    }) => (
                      <div className={styles.dragDrop}>
                        {images.length <= 0 ? <button
                          type="button"
                          className={styles.dragDrop__zone}
                          onClick={onImageUpload}
                          {...dragProps}
                        >
                          Click or Drop here image
                        </button> :
                          <button type="button" onClick={onImageRemoveAll} className={styles.dragDrop__remove}>✕</button>
                        }
                        {imageList.map((image, index) => (
                          <img key={index} className={styles.dragDrop__image} src={image['data_url']} alt="logo-image" width="100" />
                        ))}
                      </div>
                    )}
                  </ReactImageUploading>
                </div>
              </div>

              <div className={styles.formRight}>
                <div className={styles.inputWrapper}>
                  <label htmlFor="email" className={styles.label}>Email</label>
                  <input id="email"
                    className={`${styles.input} ${errors.email ? styles.input__error : '' }`}
                    {...register("email", {required: true, pattern: /^[\w.]+@\w+\.\w+/i })}
                    type="text"
                    aria-invalid={errors.email ? "true" : "false"}
                  />
                </div>

                <div className={styles.inputWrapper}>
                  <label htmlFor="contact_person" className={styles.label}>Contact Person</label>
                  <textarea id="contact_person"
                    className={`${styles.input} ${styles.textarea} ${ errors.contact_person ? styles.input__error : ''}`}
                    {...register("contact_person", { required: true })}
                  ></textarea>
                </div>
              </div>
              <button className={styles.formButton}>Submit</button>
            </form>
          </>}
        </div>
      </section>
      {contextHolder}
    </motion.main>
  );
};

export default ManageOrganization;
