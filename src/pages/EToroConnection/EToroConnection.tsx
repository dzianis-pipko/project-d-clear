import React, { useEffect, useState } from "react";
import styles from "./eToroConnection.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { fetchFastLinkDataApi, updateBrokerDataApi } from "../../services/api/broker/api.ts";

interface FastLinkData {
  fast_link_url: string,
  client_token: string,
  config_name: string
}

const EToroConnection: React.FC = () => {

  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Broker Connection`);
  const navigate = useNavigate();

  // const onSubmit= (data: IFormInput) => {
  //   console.log("data", data);
  //   navigate('/stock-portfolio');
  // };
  const [loading, setLoading] = useState(false);


  const openFastLink = (fastLinkData: FastLinkData) => {

    if (!fastLinkData) {
      return;
    }

    const fastLinkConfig = {
      fastLinkURL: fastLinkData?.fast_link_url,
      accessToken: `Bearer ${fastLinkData?.client_token}`,
      params: {
        configName: fastLinkData?.config_name,
      },
    };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    window?.fastlink.open({
      ...fastLinkConfig,
      onSuccess: (data: any) => {
        console.log('onSuccess: ', data);
      },
      onError: (data: any) => {
        console.log('onError: ', data);
      },
      onClose: async (data: any) => {
        console.log('onClose: ', data);
        const result =  data?.sites?.filter((site: any) => site.status === 'SUCCESS');
        if(result.length > 0) {
          await updateBrokerDataApi();
          navigate('/stock-portfolio');
        }
      },
      onEvent: (data: any) => {
        console.log('onEvent: ', data);
      },
    }, 'container-fastlink');
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetchFastLinkDataApi();
        setLoading(false);
        openFastLink(response.data)
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={styles.eToro}>
        <div className={styles.eToroContainer}>
          <div className={styles.eToroLeft}>
            <div className={styles.eToroLeftWrap}>
              <h3>Broker Connection</h3>
              <div className={styles.eToroDecor}></div>
              <p>
                Please provide your account information to synchronize your
                shares with ClearVote
              </p>
            </div>
          </div>
          <div className={styles.eToroRight}>
            {/* <form
              className={styles.modal__form}
              onSubmit={handleSubmit(onSubmit)}
            >
              <div className={styles.form__inputWrapper}>
                <label className={styles.form__label}>Your Name</label>
                <input
                  className={styles.form__input}
                  type="text"
                  placeholder="As provided by your broker"
                  {...register("accountId", {})}
                />
              </div>

              <div className={styles.form__inputWrapper}>
                <label className={styles.form__label}>Your Name</label>
                <input
                  className={styles.form__input}
                  type="password"
                  placeholder="As provided by your broker"
                  {...register("password", {})}
                />
              </div>

              <button type="submit" className={styles.form__submit}>
                  Submit Synchronization
              </button>
            </form> */}
            {loading && 'Loading...'}
            <div id="container-fastlink" />
          </div>
        </div>
      </section>
    </motion.main>
  );
};

export default EToroConnection;
