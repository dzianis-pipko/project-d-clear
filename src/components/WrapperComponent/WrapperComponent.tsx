import React, { ReactNode } from "react";
// import styles from "./wrapperComponent.module.scss";

interface Props {
  children: ReactNode;
  styles: CSSModuleClasses;
}

const WrapperComponent: React.FC<Props> = ({ children }) => {
  return <>{children}</>;
};

export default WrapperComponent;
