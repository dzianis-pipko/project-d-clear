import React from "react";
import styles from "./demoAccountModal.module.scss";
import { AnimatePresence } from "framer-motion";
import Modal from "../Modal/Modal";
import DemoAccountModalContent from "../DemoAccountModalContent/DemoAccountModalContent";

interface IDemoAccountModal {
  isOpenPopup: boolean;
  handleClosePopup: () => void;
}

const DemoAccountModal: React.FC<IDemoAccountModal> = ({
  isOpenPopup,
  handleClosePopup,
}) => {
  return (
    <AnimatePresence>
      {isOpenPopup && (
        <Modal
          onClose={handleClosePopup}
          modalClass={styles.demoAccountModal}
          closeClass={styles.demoAccountModalCloseClass}
          modalOverlayClass={styles.demoAccountModalOverlayClass}
          isScreenModal={true}
        >
          <DemoAccountModalContent />
        </Modal>
      )}
    </AnimatePresence>
  );
};

export default DemoAccountModal;
