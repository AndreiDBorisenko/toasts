import Toast from '../Toast';
import styles from './ToastShelf.module.css';
import { ToastContext } from '../../providers/ToastProvider';
import { useContext } from 'react'

function ToastShelf() {
  const { toasts } = useContext(ToastContext)
  return (
    <ol className={styles.wrapper}>
      {
        toasts.map(({key, variant, message }) => {
          return <li key={key} className={styles.toastWrapper}>
            <Toast id={key} variant={variant}>{message}</Toast>
          </li>
        })
      }
    </ol>
  );
}

export default ToastShelf;
