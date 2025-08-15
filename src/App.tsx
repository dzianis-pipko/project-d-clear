import React, { useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/Header/Header.tsx";
import Footer from "./components/Footer/Footer.tsx";
import "./App.scss";
import AnimatedRoutes from "./components/AnimatedRoutes/AnimatedRoutes.tsx";
import api from "./services/api/api.ts";
import { useAppSelector, useAppDispatch } from "./hooks/redux.ts";
import { fetchUserDataThunk } from "./services/redux/reducers/user/actions.ts";
import { setIsAuthAction, updateToken } from "./services/redux/reducers/auth/actions.ts";

const App: React.FC = () => {
  const token = useAppSelector(state => state.auth.csrftoken);
  const { data } = useAppSelector(state => state.user);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchUserDataThunk());
  }, [dispatch, token]);

  useEffect(() => {
    (async () => {
      await dispatch(updateToken());
      if (token) {
        api.interceptors.request.use(config => {
          config.headers['X-CSRFTOKEN'] = `${token}`;
          return config;
        });
      }
    })();
  }, [dispatch, token, document.cookie]);

  useEffect(() => {
    if (data.email) {
      dispatch(setIsAuthAction(true));
    }
  }, [data.email, dispatch]);

  return (
    <Router>
      <Header />
      <AnimatedRoutes />
      <Footer />
    </Router>
  );
};

export default App;
