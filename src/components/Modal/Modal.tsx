import React, { FC, useEffect } from "react";
import { createPortal } from "react-dom";

import ModalOverlay from "./ModalOverlay";

import { motion } from "framer-motion";

import styles from "./modal.module.scss";

const modalRoot: HTMLElement | null =
  typeof document !== "undefined" ? document.getElementById("modals") : null;

interface IModal {
  readonly children?: React.ReactNode;
  readonly onClose: () => void;
  readonly modalClass?: string;
  readonly closeClass?: string;
  readonly modalOverlayClass?: string;
  readonly isScreenModal?: boolean;
}

const Modal: FC<IModal> = ({
  children,
  onClose,
  modalClass,
  closeClass,
  modalOverlayClass,
  isScreenModal = false,
}) => {
  useEffect(() => {
    const closeOnEscape = (e: KeyboardEvent) =>
      e.key === "Escape" ? onClose && onClose() : null;
    document.body.addEventListener("keydown", closeOnEscape);
    document.body.classList.add("no-scroll");

    return () => {
      document.body.classList.remove("no-scroll");
      document.body.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  return createPortal(
    <>
      <div
        className={`${styles.popup} ${modalClass ? modalClass : ""}`}
        data-modal="popup"
      >
        <motion.div
          className={styles.popup__motion}
          initial={isScreenModal ? { x: "100%" } : { opacity: 0, scale: 0.8 }}
          animate={isScreenModal ? { x: "0" } : { opacity: 1, scale: 1 }}
          exit={isScreenModal ? { x: "100%" } : { opacity: 0, scale: 0.8 }}
          transition={
            isScreenModal
              ? {
                  ease: "easeInOut",
                  duration: 0.5,
                }
              : {}
          }
        >
          <button
            className={`${styles.popup__close} ${closeClass ? closeClass : ""}`}
            onClick={onClose}
          >
            Close
          </button>
          {children}
        </motion.div>
      </div>
      <ModalOverlay onClose={onClose} modalOverlayClass={modalOverlayClass} />
    </>,
    modalRoot!
  );
};

export default Modal;
