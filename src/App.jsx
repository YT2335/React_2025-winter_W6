import axios from "axios";
import { useEffect, useState } from "react";
import { RouterProvider } from "react-router-dom";
import { routes } from "./router";

function App() {
  const [isAuth, setIsAuth] = useState(false);

  const logout = () => {
    document.cookie =
      "crystalToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    delete axios.defaults.headers.common.Authorization;
    setIsAuth(false);
  };

  useEffect(() => {
    // 檢查登入狀態
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("crystalToken="))
      ?.split("=")[1];

    if (token) {
      axios.defaults.headers.common.Authorization = token;
      setIsAuth(true);
    }
  }, []);

  return (
    <>
      <RouterProvider router={routes({ isAuth, setIsAuth, logout })} />
    </>
  );
}

export default App;
