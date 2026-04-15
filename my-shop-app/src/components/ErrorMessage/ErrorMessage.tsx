import { ApiError } from "../../api/client";
import styles from "./ErrorMessage.module.css";

interface ErrorMessageProps {
  error: ApiError | null;
}

const ErrorMessage = ({ error }: ErrorMessageProps) => {
  if (!error) return null;

  return (
    <div className={styles.error}>
      <h3>Произошла ошибка</h3>
      <p>{error.message}</p>
      {error.status > 0 && <small>Код ошибки: {error.status}</small>}
    </div>
  );
};

export default ErrorMessage;
