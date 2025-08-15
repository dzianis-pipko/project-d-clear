import React from "react";
import styles from "./accountModal.module.scss";
import { AnimatePresence } from "framer-motion";
import Modal from "../Modal/Modal";
import AccountModalContent from "../AccountModalContent/AccountModalContent";

interface IAccountModal {
  isOpenPopup: boolean;
  handleClosePopup: () => void;
}

const AccountModal: React.FC<IAccountModal> = ({
  isOpenPopup,
  handleClosePopup,
}) => {
  return (
    <AnimatePresence>
      {isOpenPopup && (
        <Modal
          onClose={handleClosePopup}
          modalClass={styles.accountModal}
          closeClass={styles.accountModalCloseClass}
          modalOverlayClass={styles.accountModalOverlayClass}
          isScreenModal={false}
        >
          <AccountModalContent onClose={handleClosePopup} />
        </Modal>
      )}
    </AnimatePresence>
  );
};

export default AccountModal;
