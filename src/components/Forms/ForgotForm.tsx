import React from "react";
import {useForm} from "react-hook-form";

import styles from "./forms.module.scss";

interface IForgotInputProps {
  email: string;
}

interface IForgotProps {
  onSubmit: (data: IForgotInputProps) => void
}

const ForgotForm: React.FC<IForgotProps> = ({onSubmit}) => {
  const { register, handleSubmit, formState: { errors } } = useForm<IForgotInputProps>();
  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <input
        id='email'
        className={`${styles.form__input} ${errors.email ? styles.form__error: ''}`}
        {...register("email", {required: true, pattern: /^[\w.]+@\w+\.\w+/i})}
        type="text"
        placeholder="Email*"
        aria-invalid={errors.email ? "true" : "false"} />
      <button type="submit" className={styles.form__submit} style={{marginTop: '20px'}}>Reset Password</button>
    </form>
  )
}

export default ForgotForm;
