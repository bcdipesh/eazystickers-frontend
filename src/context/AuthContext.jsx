import { createContext, useEffect, useReducer } from 'react';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

// Action types
const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
const LOGOUT = 'LOGOUT';

const authReducer = (prevState, action) => {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return {
        ...prevState,
        isAuthenticated: true,
        user: action.payload.user,
        jwtToken: action.payload.jwtToken,
      };
    case LOGOUT:
      return {
        ...prevState,
        isAuthenticated: false,
        user: null,
        jwtToken: null,
      };
    default:
      return prevState;
  }
};

export const AuthProvider = ({ children }) => {
  const initialAuthState = (() => {
    try {
      const jwtToken = localStorage.getItem('jwtToken');
      const user = JSON.parse(localStorage.getItem('user'));
      return {
        isAuthenticated: jwtToken !== null && user !== null,
        user: user,
        jwtToken: jwtToken,
      };
    } catch (error) {
      console.error('Error parsing auth state from localStorage', error);
      return {
        isAuthenticated: false,
        user: null,
        jwtToken: null,
      };
    }
  })();

  const [authState, dispatch] = useReducer(authReducer, initialAuthState);

  useEffect(() => {
    try {
      if (authState.isAuthenticated) {
        localStorage.setItem('jwtToken', authState.jwtToken);
        localStorage.setItem('user', JSON.stringify(authState.user));
      } else {
        localStorage.removeItem('jwtToken');
        localStorage.removeItem('user');
      }
    } catch (error) {
      console.error('Error updating auth state in localStorage', error);
    }
  }, [authState.isAuthenticated, authState.jwtToken, authState.user]);

  const loginSuccess = (jwtToken, user) => {
    dispatch({
      type: LOGIN_SUCCESS,
      payload: { jwtToken, user },
    });
  };

  const logout = () => {
    dispatch({ type: LOGOUT });
  };

  return (
    <AuthContext.Provider value={{ authState, loginSuccess, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
