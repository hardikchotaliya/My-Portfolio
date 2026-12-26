import styles from './style.module.css';
const HyperOne = ({ value }) => {
  return <h2 className={`maingeader ${styles.h1}`}>{value}</h2>;
};

export default HyperOne;
