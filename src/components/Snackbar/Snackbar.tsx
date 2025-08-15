import { FC, useCallback, useEffect, useRef } from 'react';
import { notification } from 'antd';
// import styles from "./snackbar.module.scss";

type NotificationType = 'success' | 'info' | 'warning' | 'error';

interface SnackbarProps {
  type: NotificationType;
}

const Snackbar: FC<SnackbarProps> = ({ type }) => {
  const initialized = useRef(false);

  const [api, contextHolder] = notification.useNotification();

  const openNotificationWithIcon = useCallback((type: NotificationType) => {
    api[type]({
      placement: 'top',
      // style: { backgroundColor: type === "error" ? "red" : "green", },
      message:
      <div style={{ color: type === "error" ? "red" : "green" }}>{type === 'success' ? 'Transaction successful' : 'Transaction failed'}</div>,
    });
  }, [api]);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
      openNotificationWithIcon(type);
    }
 
  }, [openNotificationWithIcon, type]);

  return (
    <>
      {contextHolder}
    </>

  );
};

export default Snackbar;
