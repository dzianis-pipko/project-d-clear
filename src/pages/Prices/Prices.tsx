import React, { useEffect } from "react";
import styles from "./prices.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import { chooseTierDataThunk, fetchTiersDataThunk } from "../../services/redux/reducers/tiers/actions.ts";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { notification } from "antd";
import { NotificationPlacement } from "antd/es/notification/interface";

const Prices: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Prices`);

  const naviagate = useNavigate();
  const dispatch = useAppDispatch();

  const { data, loading } = useAppSelector(state => state.tiers);

  const [api, contextHolder] = notification.useNotification();

  const openNotification = (placement: NotificationPlacement, message: string) => {
    api.info({
      message: message,
      placement,
    });
  };

  const handleClick = async (id: number) => {
    const response = await dispatch(chooseTierDataThunk({ id }));
    if (chooseTierDataThunk.fulfilled.match(response)) {
      naviagate('/create-organizer-accounts');
    } else {
      openNotification('bottom', 'An error occurred, please try later');
    }
  }

  useEffect(() => {
    dispatch(fetchTiersDataThunk())
  }, [dispatch]);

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
          <h2 className={styles.title}>Choose your pricing plan</h2>

          <div className={styles.row}>
            {loading ? 'Loading...' : data?.map(item => (
              <div key={item.name} className={styles.col}>
                <div className={styles.upBlock}>
                  <p className={styles.name}>{item.name}</p>
                  <div className={styles.priceWrapper}>
                    <p className={styles.price}><sup>€</sup>{item.cost}</p>
                    <p className={styles.priceText}>Every {item.interval_count > 1 && item.interval_count} {item.interval}</p>
                    {item.description && <p className={styles.description}>{item.description}</p>}
                  </div>
                  {item.on_request ? (
                    <NavLink to={'/contact-us'} className={styles.btn}>Contact us</NavLink>
                  ) : (
                    <button className={styles.btn} onClick={() => handleClick(item.id)}>{item.trial === 0 ? 'Subscribe' : 'Start Free trial'}</button>
                  )}
                </div>
                <div className={styles.downBlock}>
                  {item.features ? item.features?.map((text, i) => (
                    <p className={styles.infoText} key={i}>
                      {text}
                    </p>
                  )) : '---'}
                </div>
              </div>
            ))}
          </div>
        </div>
        {contextHolder}
      </section>
    </motion.main>
  );
};

export default Prices;
