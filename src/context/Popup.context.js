import { createContext, useContext, useState } from "react";
import Popup from "../components/Popup";

const PopupContext = createContext();

export const PopupProvider = () => {
  const [data, setData] = useState(null);
  const [shown, setShown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const hide = () => {
    setShown(false);
    data?.handleDismiss();
  };

  const show = ({
    icon = null,
    title = "Title",
    description = "Description",
    handleDismiss = () => {},
    handleProceed = () => {},
  }) => {
    setData({});
    setShown(true);
  };

  return (
    <PopupContext.Provider
      value={{
        show,
        hide,
      }}
    >
      {children}
      <Popup visible={shown} hide={hide} icon={data?.icon} />
    </PopupContext.Provider>
  );
};

export const usePopup = () => {
  const popup = useContext(PopupContext);

  return popup;
};
