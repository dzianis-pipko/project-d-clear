import React, { SyntheticEvent } from "react";
import styles from "./signUpButton.module.scss";

interface ISignUpButton {
  title?: string;
  link?: string;
  onClick?: (e: SyntheticEvent) => void;
}

const SignUpButton: React.FC<ISignUpButton> = ({
  title = "Interested? Sign up & try ClearVote",
  link = "/",
  onClick,
}) => {
  return (
    <div className={styles.signUpLinkWrap}>
      <a onClick={onClick} href={link} className={styles.signUpLink}>
        <span>{title}</span>
        <svg
          className={styles.signUpIconRight}
          fill="currentColor"
          width="800px"
          height="800px"
          viewBox="-77 0 512 512"
        >
          <title>right</title>
          <path d="M98 460L64 426 227 262 64 98 98 64 294 262 98 460Z" />
        </svg>
      </a>
    </div>
  );
};

export default SignUpButton;
