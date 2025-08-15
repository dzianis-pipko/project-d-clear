import { forwardRef, useMemo } from "react";

import { useAppSelector } from "../../hooks/redux.ts";

import styles from "./user-button.module.scss";

type TButtonProps = {
  type: "button";
};

const UserButton = forwardRef<HTMLButtonElement, TButtonProps>((props, ref) => {
  const { data } = useAppSelector(state => state.user);

  const sign = useMemo(
    () => data?.email?.slice(0, 1).toUpperCase(),
    [data?.email]
  );

  return (
    <button ref={ref} type={props.type} className={styles.button}>
      <span className={styles.icon}>
        <span className={styles.iconSign}>{sign}</span>
      </span>
    </button>
  );
});

export default UserButton;
