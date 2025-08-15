import React, { useEffect, useState } from "react";
import styles from "./history.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import GoBack from "../../components/GoBack/GoBack.tsx";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";
import { format } from "date-fns";
import { updatePointsDateThunk } from "../../services/redux/reducers/user/actions.ts";
import { fetchTransactionsDataThunk } from "../../services/redux/reducers/transactions/actions.ts";
import { Pagination } from "antd";

const History: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | History`);
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: { first_name, points },
    pointsDate,
  } = useAppSelector((state) => state.user);
  const { data: transactionsData, loading } = useAppSelector((state) => state.transactions);
  const dispatch = useAppDispatch();

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  useEffect(() => {
    dispatch(fetchTransactionsDataThunk(1));
    dispatch(updatePointsDateThunk());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchTransactionsDataThunk(currentPage));
  }, [dispatch, currentPage]);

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

          <h2 className={styles.title}>
            Your CVP Earning history,
            <br /> {first_name}
          </h2>
          <p className={styles.description}>
            Your current balance is:{" "}
            <span className={styles.bold}>{points} CVP</span> as of{" "}
            {pointsDate ? format(new Date(pointsDate), "dd.MM.yyyy") : "---"}
          </p>

          <table className={styles.table}>
            <thead className={styles.table__head}>
              <tr className={styles.table__head_row}>
                <th className={styles.table__label}>Date</th>
                <th className={styles.table__label}>Event</th>
                <th className={styles.table__label}>CVP Earned</th>
              </tr>
            </thead>
            <tbody className={styles.table__body}>
              {loading ? (
                <tr>
                  <td>Loading...</td>
                </tr>
              ) : transactionsData?.transactions?.map((item) => (
                <tr key={item.transaction_type} className={styles.table__body_row}>
                  <td className={styles.table__value}>{item.time ? format(new Date(item.time), "dd.MM.yyyy") : "---"}</td>
                  <td className={styles.table__value}>{item.transaction_type}</td>
                  <td className={styles.table__value}>{item.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {
            transactionsData?.transactions?.length > 10 && (
              <div className={styles.paginationWrapper}>
                {/* TODO: add total pages props */}
                <Pagination onChange={handlePageChange} defaultCurrent={1} />
              </div>
            )
          }
        </div>
      </section>
    </motion.main>
  );
};

export default History;
