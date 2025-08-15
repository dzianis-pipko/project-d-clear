import React, { useState, MouseEvent } from "react";
import { Link } from "react-router-dom";

import SignUpForm from "../Forms/SignUpForm";
import LoginForm from "../Forms/LoginForm";
import ForgotForm from "../Forms/ForgotForm";

import IconGoogle from "/images/google.svg";
import IconFacebook from "/images/facebook.svg";

import styles from "./signup-modal.module.scss";

interface ISignUpInputProps {
  email: string;
  password1: string;
  password2: string;
  first_name?: string;
  last_name?: string;
  mobile_number?: string;
  invite_code: string;
}

interface ILoginInputProps {
  email: string;
  password: string;
}

interface IForgotInputProps {
  email: string;
}

interface ISignUpProps {
  onSignUp: (data: ISignUpInputProps) => void;
  onLogin: (data: ILoginInputProps) => void;
  onForgot: (data: IForgotInputProps) => void;
}

const SignUpModal: React.FC<ISignUpProps> = ({
  onSignUp,
  onLogin,
  onForgot,
}) => {
  const [signUp, setSignUp] = useState<boolean>(true);
  const [login, setLogin] = useState<boolean>(false);
  const [forgot, setForgot] = useState<boolean>(false);

  const handleShowSignUp = (e: MouseEvent) => {
    e.preventDefault();
    setSignUp(true);
    setLogin(false);
  };

  const handleShowLogin = (e: MouseEvent) => {
    e.preventDefault();
    setSignUp(false);
    setLogin(true);
  };

  const handleShowForgot = (e: MouseEvent) => {
    e.preventDefault();
    setLogin(false);
    setForgot(true);
  };

  return (
    <>
      {signUp && (
        <>
          <h2 className={styles.modal__title}>Account Sign Up</h2>
          <p className={styles.modal__text} style={{ marginBottom: "15px" }}>
            Already an <span>Invite Code</span>? Create your account just below.
          </p>
          <p className={styles.modal__text}>
            Already member?{" "}
            <a href="#" onClick={handleShowLogin}>
              Log In
            </a>
          </p>
          <SignUpForm onSubmit={onSignUp} />
          <p className={styles.modal__sub}>
            Already member?{" "}
            <a href="#" onClick={handleShowLogin}>
              Log In
            </a>
          </p>
        </>
      )}
      {login && (
        <>
          <h2 className={styles.modal__title} style={{ marginBottom: "15px" }}>
            Log In
          </h2>
          <p className={styles.modal__text} style={{ marginBottom: "24px" }}>
            New to this site?{" "}
            <a href="#" onClick={handleShowSignUp}>
              Sign Up
            </a>
          </p>
          <LoginForm onSubmit={onLogin} />
          <p
            className={`${styles.modal__text} ${styles.modal__text_small}`}
            style={{ textAlign: "left", maxWidth: "306px", margin: "0 auto" }}
          >
            <a href="#" onClick={handleShowForgot}>
              Forgot password?
            </a>
          </p>
          <div className={styles.modal__extra}>
            <p className={styles.modal__sub}>or Log In with</p>
            <ul className={styles.socials}>
              <li>
                <Link to="https://google.com" title="Google">
                  <img src={IconGoogle} width={27} height={27} alt="Google" />
                </Link>
              </li>
              <li>
                <Link to="https://facebook.com" title="Facebook">
                  <img
                    src={IconFacebook}
                    width={27}
                    height={27}
                    alt="Facebook"
                  />
                </Link>
              </li>
            </ul>
          </div>
        </>
      )}
      {forgot && (
        <>
          <h2 className={styles.modal__title}>Reset password</h2>
          <p className={styles.modal__sub} style={{ marginBottom: "24px" }}>
            Enter your login email and we’ll send <br />
            you a link to reset your password.
          </p>
          <ForgotForm onSubmit={onForgot} />
        </>
      )}
    </>
  );
};

export default SignUpModal;
