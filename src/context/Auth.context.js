import {createContext, useContext, useState} from 'react';
import {useApi} from '../api';

const loggedOut = () => ({
  isLoggingIn: false,
  isLoggedIn: false,
  user: null,
});

const loggingIn = () => ({
  isLoggingIn: true,
  isLoggedIn: false,
  user: null,
});

const loggedIn = ({role}) => ({
  isLoggingIn: false,
  isLoggedIn: true,
  user: {
    role,
    data: null,
  },
});

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
  const [auth, setAuth] = useState(loggedOut());
  const api = useApi();

  const logInUtil = ({role, accessToken, refreshToken}) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    setAuth(loggedIn({role}));
  };

  const logOut = () => {
    localStorage.clear();
    setAuth(loggedOut());
  };

  const logIn = async ({countryCode, cellNumber, password, deviceToken}) => {
    setAuth(loggingIn());
    api
      .apiLogin({countryCode, cellNumber, password, deviceToken})
      .then(res => {
        const {
          body: {role, accessToken, refreshToken},
        } = res.data;
        logInUtil({role, accessToken, refreshToken});
      })
      .catch(error => {
        logOut();
        console.log(error);
      });
  };

  const contextValue = {
    data: auth,
    logIn,
    logOut,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const auth = useContext(AuthContext);
  return auth;
};
