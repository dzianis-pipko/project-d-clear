import React from "react";
import { useForm } from "react-hook-form";

import styles from "./forms.module.scss";

interface ISignUpInputProps {
  email: string;
  password1: string;
  password2: string;
  first_name?: string;
  last_name?: string;
  mobile_number?: string;
  invite_code: string;
}

interface ISignUpProps {
  onSubmit: (data: ISignUpInputProps) => void;
}

const SignUpForm: React.FC<ISignUpProps> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ISignUpInputProps>();

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <input
        className={`${styles.form__input} ${
          errors.email ? styles.form__error : ""
        }`}
        {...register("email", { required: true, pattern: /^[\w.]+@\w+\.\w+/i })}
        type="text"
        placeholder="Email*"
        aria-invalid={errors.email ? "true" : "false"}
      />
      <input
        className={`${styles.form__input} ${
          errors.password1 ? styles.form__error : ""
        }`}
        type="password"
        placeholder="Password"
        {...register("password1", { required: true })}
      />
      <input
        className={`${styles.form__input} ${
          errors.password2 ? styles.form__error : ""
        }`}
        type="password"
        placeholder="Confirm Password"
        {...register("password2", { required: true })}
      />
      <input
        className={styles.form__input}
        type="text"
        placeholder="First name"
        {...register("first_name", {})}
      />
      <input
        className={styles.form__input}
        type="text"
        placeholder="Last name"
        {...register("last_name", {})}
      />
      <input
        className={styles.form__input}
        type="tel"
        placeholder="Mobile number"
        {...register("mobile_number", {})}
      />
      <input
        className={`${styles.form__input} ${
          errors.invite_code ? styles.form__error : ""
        }`}
        type="text"
        placeholder="Invite code*"
        {...register("invite_code", { required: true })}
      />

      <button type="submit" className={styles.form__submit}>
        Create Account
      </button>
    </form>
  );
};

export default SignUpForm;
