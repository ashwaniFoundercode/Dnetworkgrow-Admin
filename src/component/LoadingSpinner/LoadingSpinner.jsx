import LoadingSpinner, {
  GlobalLoader as ReusableGlobalLoader,
} from "../reusableComponent/LoadingSpinner/LoadingSpinner";

export const GlobalLoader = () => <ReusableGlobalLoader />;

const LegacyLoadingSpinner = (props) => <LoadingSpinner {...props} />;

export default LegacyLoadingSpinner;
