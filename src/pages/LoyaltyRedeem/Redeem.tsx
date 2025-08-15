import React, { useEffect } from "react";
import styles from "./redeem.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import GoBack from "../../components/GoBack/GoBack.tsx";
import { NavLink, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { updatePointsDateThunk } from "../../services/redux/reducers/user/actions.ts";
import { createRewardThunk, fetchRewardsDataThunk } from "../../services/redux/reducers/rewards/actions.ts";
import { notification } from "antd";
import { NotificationPlacement } from "antd/es/notification/interface";

const Redeem: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Redeem`);
  const navigate = useNavigate();

  const {
    data: { first_name, points },
    pointsDate,
  } = useAppSelector((state) => state.user);
  const {
    data: rewardsData,
    loading,
  } = useAppSelector((state) => state.rewards);

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchRewardsDataThunk());
    dispatch(updatePointsDateThunk());
  }, [dispatch]);

  const [api, contextHolder] = notification.useNotification();

  const openNotification = (placement: NotificationPlacement, message: string) => {
    api.info({
      message,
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

  const handleCreateReward = async (id: number) => {
    const response = await dispatch(createRewardThunk({id}))
    if (createRewardThunk.fulfilled.match(response)) {
      navigate(`/loyalty-programm/redeem/${id}`)
    } else {
      handleErrorResponse(response.payload);
    }
  }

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
          <GoBack className={styles.goback} />

          <h2 className={styles.title}>Redeem your CVP, {first_name}</h2>
          <p className={styles.description}>
            Thanks for your participation so far in ClearVote's{" "}
            <span className={styles.bold}>Vote2Ear™</span> program! By doing so,
            you are not only ensuring <br /> that your voice counts but also
            earning rewards.
          </p>
          <p className={styles.description}>
            Depending on your CVP balance, you can redeem your points and enjoy
            one the perks we offer:
          </p>
          <p className={styles.description}>
            Stable Coins (USDC), branded merchandise, VIP invitations to a
            corporate event of your preferred company and <br />
            many options more coming soon.
          </p>
          <p className={styles.description}>
            Your current balance is:{" "}
            <span className={styles.bold}>{points} CVP</span> as of{" "}
            {pointsDate ? format(new Date(pointsDate), "dd.MM.yyyy") : ""}
          </p>
          <div className={styles.row}>
            {loading ? 'Loading...' : rewardsData?.results?.map((item) => (
              <div key={item.id} className={styles.col}>
                {item.image && <img className={styles.image} src={item.image} alt="image" /> }
                <p className={styles.colTitle}>{item.name}</p>
                <p className={styles.colDescription}>{item.description}</p>
                <p className={styles.colCvp}>CVP Required: {item.price}</p>
                {item.has_input ? (
                  <NavLink
                    to={`/loyalty-programm/redeem/${item.id}`}
                    className={styles.colBtn}
                  >
                    Redeem
                  </NavLink>
                ) : (
                  <button className={styles.colBtn} onClick={() => handleCreateReward(item.id)}>Redeem</button>
                )}
              </div>
            ))}
          </div>
        </div>
        {contextHolder}
      </section>
    </motion.main>
  );
};

export default Redeem;
