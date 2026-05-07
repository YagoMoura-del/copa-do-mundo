import { FiAlertCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

function NotFound() {
    return (
        <div className={styles.errorWrapper}>
            <div className={styles.errorHeader}>
                <FiAlertCircle className={styles.errorIcon} aria-label="Erro 404" />
                <h1>404</h1>
            </div>
            <p>Opa! Essa página não existe.</p>
            <Link to="/" className={styles.backButton}>
                Voltar para a Home
            </Link>
        </div>
    );
}

export default NotFound;
