import React from "react";
import { useForm } from "react-hook-form";

import styles from "./forms.module.scss";

interface ILogin {
  email: string;
  password: string;
}

interface ILoginProps {
  onSubmit: (data: ILogin) => void;
}

const LoginForm: React.FC<ILoginProps> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ILogin>();

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      {/* <input
        className={styles.form__input}
        type="text"
        placeholder="Username"
        {...register("username", {})}
      /> */}
      <input
        id="email"
        className={`${styles.form__input} ${
          errors.email ? styles.form__error : ""
        }`}
        {...register("email", { required: true, pattern: /^[\w.]+@\w+\.\w+/i })}
        type="text"
        placeholder="Email*"
        aria-invalid={errors.email ? "true" : "false"}
      />
      <input
        id="password"
        className={styles.form__input}
        type="password"
        placeholder="Password*"
        {...register("password", { required: true })}
        style={{ marginBottom: "32px" }}
      />
      <button type="submit" className={styles.form__submit}>
        Log In
      </button>
    </form>
  );
};

export default LoginForm;
