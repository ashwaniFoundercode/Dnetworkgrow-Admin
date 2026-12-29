// 404 Not Found page
import { useNavigate } from "react-router-dom";
import Button from "../../component/reusableComponent/button";
import { ROUTES } from "../../data/shared/appData";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-page flex items-center justify-center p-6">
      <div className="bg-surface rounded-[10px] p-8 text-center shadow-sm border border-line max-w-[400px] w-full">
        <h1 className="text-[24px] font-bold text-heading">Page Not Found</h1>
        <p className="text-[13px] text-muted mt-1.5 mb-5">
          The page you are looking for does not exist.
        </p>
        <Button onClick={() => navigate(ROUTES.DASHBOARD)}>
          Go to Dashboard
        </Button>
      </div>
    </div>
  );
}
