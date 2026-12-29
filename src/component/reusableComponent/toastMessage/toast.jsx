import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./toast.css";

export const GlobalToast = () => (
  <ToastContainer
    position="top-right"
    autoClose={3000}
    hideProgressBar={false}
    newestOnTop
    closeOnClick
    pauseOnHover
    draggable
    className="app-toast-container"
    toastClassName="!bg-surface !text-heading !border !border-line !rounded-xl !text-[13.5px] !font-medium"
  />
);

export const showSuccessToast = (message) => {
  toast.success(message || "Success!");
};

export const showErrorToast = (message) => {
  toast.error(message || "Something went wrong. Please try again.");
};
