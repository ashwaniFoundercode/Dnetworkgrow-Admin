// Root application component with Router and MotionConfig
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "motion/react";
import AppRouter from "./Router";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </MotionConfig>
  );
}
