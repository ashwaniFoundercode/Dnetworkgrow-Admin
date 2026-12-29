import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import AppRouter from "./Router.jsx";
import { GlobalToast } from "./component/reusableComponent/toastMessage/toast.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppRouter />
    <GlobalToast />
  </StrictMode>
);
