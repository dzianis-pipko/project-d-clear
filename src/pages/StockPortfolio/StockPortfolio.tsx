import React, { useEffect } from "react";
import styles from "./stockPortfolio.module.scss";
import {
  shareOnFacebook,
  shareOnTwitter,
  shareOnLinkedIn,
  useTitle,
} from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { fetchBrokerOrganizationsDataThunk } from "../../services/redux/reducers/brokers/actions.ts";
import { BrokerOrnization } from "../../services/api/broker/types.ts";
import { setPoolDataAction } from "../../services/redux/reducers/usersPools/actions.ts";
import { Dropdown } from "antd";
import { format } from "date-fns";

const StockPortfolio: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Stock portfolio`);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { data, loading } = useAppSelector((state) => state.brokers);

  useEffect(() => {
    dispatch(fetchBrokerOrganizationsDataThunk());
  }, [dispatch]);

  const handleClick = async (item: BrokerOrnization) => {
    await dispatch(setPoolDataAction(item));
    navigate(`/vote-campaigns/${item.symbol}`);
  };

  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={styles.stock}>
        <div className="container">
          <div className={styles.stockTitleWrap}>
            <h2 className={styles.stockTitle}>
              Enrique, this is your current portfolio of shares and voting
              rights
            </h2>
          </div>
          <table>
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Logo</th>
                <th>Ticker</th>
                <th>Number of Shares</th>
                <th>Vote Available</th>
                <th>Last sync</th>
              </tr>
            </thead>
            <tbody>
              {loading
                ? "Loading..."
                : data?.map((item) => (
                    <tr className={styles.rowData} key={item.company_name}>
                      <td>{item.company_name}</td>
                      <td>
                        <div className={styles.tableImgWrap}>
                          <img src={item.logo ? `media/${item.logo}` :  'https://t4.ftcdn.net/jpg/04/73/25/49/360_F_473254957_bxG9yf4ly7OBO5I0O5KABlN930GwaMQz.jpg'} alt={"logo"} />
                        </div>
                      </td>
                      <td>{item.symbol}</td>
                      <td>{item.quantity}</td>
                      <td>
                        {item.polls === 0 ? (
                          <p className={styles.noPollsText}>
                            No available polls
                          </p>
                        ) : item.polls && item.polls > 0 ? (
                          <button
                            className={styles.requestBtn}
                            onClick={() => handleClick(item)}
                          >
                            View polls
                          </button>
                        ) : (
                          <Dropdown
                            menu={{
                              items: [
                                {
                                  label: (
                                    <button
                                      className={styles.shareButton}
                                      onClick={() => {
                                        shareOnFacebook(
                                          `${window.location.origin}/vote-campaigns/${item.symbol}`,
                                          item.company_name
                                        );
                                      }}
                                    >
                                      Facebook
                                    </button>
                                  ),
                                  key: "0",
                                },
                                {
                                  label: (
                                    <button
                                      className={styles.shareButton}
                                      onClick={() => {
                                        shareOnTwitter(
                                          `${window.location.origin}/vote-campaigns/${item.symbol}`,
                                          item.company_name
                                        );
                                      }}
                                    >
                                      Twitter
                                    </button>
                                  ),
                                  key: "1",
                                },
                                {
                                  label: (
                                    <button
                                      className={styles.shareButton}
                                      onClick={() => {
                                        shareOnLinkedIn(
                                          `${window.location.origin}/vote-campaigns/${item.symbol}`,
                                          item.company_name
                                        );
                                      }}
                                    >
                                      LinkedIn
                                    </button>
                                  ),
                                  key: "2",
                                },
                              ],
                            }}
                            trigger={["click"]}
                          >
                            <button className={styles.requestBtn}>
                              Request add
                            </button>
                          </Dropdown>
                        )}
                      </td>
                      <td>
                        {format(new Date(item.last_update), "dd.MM.yyyy")}
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </section>
    </motion.main>
  );
};

export default StockPortfolio;
