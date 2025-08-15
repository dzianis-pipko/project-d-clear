import React, { useEffect, useMemo, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../hooks/redux.ts";

import Logo from "../../ui/Logo/Logo.tsx";
import LoginButton from "../../ui/LoginButton/LoginButton.tsx";
import Modal from "../Modal/Modal";
import SignUpModal from "../SignUpModal/SignUpModal.tsx";
import UserButton from "../../ui/UserButton/UserButton.tsx";

import DemoAccountModal from "../DemoAccountModal/DemoAccountModal.tsx";

import { useMediaQuery } from "../../utils/helpers.ts";
import styles from "./header.module.scss";
import { notification } from "antd";
import { NotificationPlacement } from "antd/es/notification/interface";
import {
  logInThunk,
  logoutThunk,
  signUpThunk,
} from "../../services/redux/reducers/auth/actions.ts";
import { RequestLogin, RequestSignUp } from "../../services/api/user/types.ts";
interface IForgot {
  email: string;
}

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isAuth } = useAppSelector((state) => state.auth);
  const { data } = useAppSelector((state) => state.user);

  const navigate = useNavigate();
  const isDesktop = useMediaQuery("(min-width: 992px)");
  const isOrganizer = useMemo<boolean>(
    () => data.member_role === "owner",
    [data.member_role]
  );
  const isContributor = useMemo<boolean>(
    () => data.member_role === "contributor",
    [data.member_role]
  );

  const hamRef = useRef<HTMLButtonElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLButtonElement>(null);

  const [open, setOpen] = useState<boolean>(false);
  const [showSignUp, setShowSignUp] = useState<boolean>(false);
  const [showDemoAccountModal, setShowDemoAccountModal] =
    useState<boolean>(false);
  const [showMenu, setShowMenu] = useState<boolean>(false);
  const organizationsPages = useMemo(
    () => [
      {
        name: "Organization board",
        link: "/board",
      },
      {
        name: "Manage organization",
        link: "/manage-organization",
      },
      {
        name: "Manage team",
        link: "/manage-team",
      },
      {
        name: "Manage campaigns",
        link: "/manage-voting-campaigns",
      },
    ],
    []
  );

  const [api, contextHolder] = notification.useNotification();

  const openNotification = (
    placement: NotificationPlacement,
    message: string
  ) => {
    api.info({
      message: message,
      placement,
    });
  };

  const handleErrorResponse = (error: any) => {
    if (error.response) {
      openNotification(
        "bottom",
        JSON.stringify(error.response.data, null, 2).length > 500
          ? `Status - ${error.response?.status} ${JSON.stringify(
              error.response?.data,
              null,
              2
            )?.slice(0, 500)}...`
          : `Status - ${error.response?.status} ${JSON.stringify(
              error.response.data,
              null,
              2
            )}`
      );
    } else {
      openNotification(
        "bottom",
        "An error occurred while sending the request."
      );
    }
  };

  const onSignUp = async (data: RequestSignUp) => {
    const response = await dispatch(signUpThunk(data));
    if (signUpThunk.fulfilled.match(response)) {
      setShowSignUp(false);
    } else {
      handleErrorResponse(response.payload);
    }
  };

  const onLogin = async (data: RequestLogin) => {
    const response = await dispatch(logInThunk(data));
    if (logInThunk.fulfilled.match(response)) {
      setShowSignUp(false);
    } else {
      handleErrorResponse(response.payload);
    }
  };

  const onForgot = (data: IForgot) => {
    console.log("data:", data);
  };

  const handleShowLogin = () => setShowSignUp(true);

  const handleCloseLogin = () => setShowSignUp(false);

  const handleShowDemoAccountModal = () => setShowDemoAccountModal(true);

  const handleCloseDemoAccountModal = () => setShowDemoAccountModal(false);

  const handleLogOut = async () => {
    dispatch(logoutThunk());
    setShowMenu(false);
    navigate("/", { replace: true });
  };

  useEffect(() => {
    if (isAuth) {
      handleCloseLogin();
    }
  }, [isAuth]);

  useEffect(() => {
    const handleUserMenu = () => {
      setShowMenu((prev) => !prev);
    };

    const user: HTMLButtonElement | null = userRef.current;

    const handleClickOutside = (event: MouseEvent) => {
      if (user && !user.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    user?.addEventListener("click", handleUserMenu);

    document.addEventListener("click", handleClickOutside);

    return () => {
      user?.removeEventListener("click", handleUserMenu);
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isAuth]);

  useEffect(() => {
    const handleToggleNav = () => {
      hamRef?.current?.classList.toggle(styles.hamburger__active);
      setOpen(!open);
      if (!open) {
        document.body.classList.add("no-scroll");
      } else {
        document.body.classList.remove("no-scroll");
      }
    };

    const handleCloseNav = () => {
      hamRef?.current?.classList.remove(styles.hamburger__active);
      setOpen(false);
      document.body.classList.remove("no-scroll");
    };

    const ham: HTMLButtonElement | null = hamRef.current;
    const backdrop: HTMLDivElement | null = backdropRef.current;

    ham?.addEventListener("click", handleToggleNav);
    backdrop?.addEventListener("click", handleCloseNav);

    return () => {
      ham?.removeEventListener("click", handleToggleNav);
      backdrop?.removeEventListener("click", handleCloseNav);
    };
  }, [open]);

  useEffect(() => {
    if (isDesktop) {
      document.body.classList.contains("no-scroll") &&
        document.body.classList.remove("no-scroll");
      hamRef?.current?.classList.contains(styles.hamburger__active) &&
        hamRef?.current?.classList.remove(styles.hamburger__active);
      open && setOpen(false);
    }
  }, [isDesktop, open]);

  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    isActive ? styles.menu__active : "";

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.header__inner}>
          <button type="button" className={styles.hamburger} ref={hamRef}>
            <span></span>
            <span></span>
            <span></span>
          </button>
          <Logo />
          {isDesktop ? (
            <nav className={styles.nav}>
              <ul className={styles.menu}>
                <li className={styles.menu__item}>
                  <NavLink className={linkClasses} to="/who-we-are">
                    Who We Are
                  </NavLink>
                </li>
                <li className={styles.menu__item}>
                  <NavLink className={linkClasses} to="/how-it-works">
                    How it Works
                  </NavLink>
                </li>
                <li className={styles.menu__item}>
                  <NavLink className={linkClasses} to="/contact-us">
                    Contact Us
                  </NavLink>
                </li>
                {/* <li className={styles.menu__item}>
                  <NavLink className={linkClasses} to="/first">
                    first
                  </NavLink>
                </li>
                <li className={styles.menu__item}>
                  <NavLink className={linkClasses} to="/second">
                    second
                  </NavLink>
                </li>
                <li className={styles.menu__item}>
                  <NavLink className={linkClasses} to="/third">
                    third
                  </NavLink>
                </li> */}
              </ul>
            </nav>
          ) : (
            <AnimatePresence>
              {!isDesktop && open && (
                <>
                  <motion.nav
                    initial={{ opacity: 0, x: "-100%" }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: "-100%" }}
                    transition={{
                      ease: "easeOut",
                      duration: 0.3,
                    }}
                    className={styles.nav}
                  >
                    <div className={styles.login}>
                      {!isAuth && (
                        <button type="button" className={styles.login__button}>
                          Log In
                        </button>
                      )}
                    </div>
                    <ul className={styles.menu}>
                      <li className={styles.menu__item}>
                        <NavLink className={linkClasses} to="/">
                          Home
                        </NavLink>
                      </li>
                      <li className={styles.menu__item}>
                        <NavLink className={linkClasses} to="/who-we-are">
                          Who We Are
                        </NavLink>
                      </li>
                      <li className={styles.menu__item}>
                        <NavLink className={linkClasses} to="/how-it-works">
                          How it Works
                        </NavLink>
                      </li>
                      <li className={styles.menu__item}>
                        <NavLink className={linkClasses} to="/contact-us">
                          Contact Us
                        </NavLink>
                      </li>
                    </ul>
                  </motion.nav>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      ease: "easeOut",
                      duration: 0.3,
                    }}
                    className={styles.backdrop}
                    ref={backdropRef}
                  ></motion.div>
                </>
              )}
            </AnimatePresence>
          )}
          <div className={styles.buttonWrapper}>
            <button
              role="button"
              className={styles.button}
              onClick={handleShowDemoAccountModal}
            >
              Try ClearVote
              <svg
                className={styles.button__icon}
                xmlns="http://www.w3.org/2000/svg"
                width={10}
                height={10}
                viewBox="0 0 60 60"
              >
                <path
                  d="M46.5 28.9L20.6 3c-.6-.6-1.6-.6-2.2 0l-4.8 4.8c-.6.6-.6 1.6 0 2.2l19.8 20-19.9 19.9c-.6.6-.6 1.6 0 2.2l4.8 4.8c.6.6 1.6.6 2.2 0l21-21 4.8-4.8c.8-.6.8-1.6.2-2.2z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
          {isAuth ? (
            <UserButton ref={userRef} type="button" />
          ) : (
            <LoginButton onClick={handleShowLogin} />
          )}
          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, y: "10px" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "10px" }}
                transition={{
                  ease: "easeOut",
                  duration: 0.3,
                }}
                className={styles.userMenu}
              >
                <ul>
                  {!isOrganizer && !isContributor && (
                    <>
                      <li>
                        <NavLink to="/broker-connection">
                          Broker Connection
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/loyalty-programm">
                          Loyalty Programm
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/prices">Prices</NavLink>
                      </li>
                      {/* <li>
                        <NavLink to="/create-organizer-accounts">
                          Organizer's Account Creation
                        </NavLink>
                      </li> */}
                    </>
                  )}
                  <li>
                    <NavLink to="/my-account">My Account</NavLink>
                  </li>

                  {isOrganizer &&
                    organizationsPages.map((page) => (
                      <li key={page.name}>
                        <NavLink to={page.link}>{page.name}</NavLink>
                      </li>
                    ))}
                  {isContributor && (
                    <>
                      <li>
                        <NavLink to={"/board"}>Organization board</NavLink>
                      </li>
                      <li>
                        <NavLink to={"/manage-voting-campaigns"}>
                          Manage campaigns
                        </NavLink>
                      </li>
                    </>
                  )}
                  <li role="separator">
                    <hr />
                  </li>
                  <li>
                    <button type="button" onClick={handleLogOut}>
                      Log Out
                    </button>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence>
        {showSignUp && (
          <Modal onClose={handleCloseLogin} modalClass={styles.modal}>
            <div className={styles.modal__inner}>
              <div className={styles.modal__body}>
                <SignUpModal
                  onSignUp={onSignUp}
                  onLogin={onLogin}
                  onForgot={onForgot}
                />
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
      <DemoAccountModal
        isOpenPopup={showDemoAccountModal}
        handleClosePopup={handleCloseDemoAccountModal}
      />
      {contextHolder}
    </header>
  );
};

export default Header;
