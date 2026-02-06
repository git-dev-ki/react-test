import styles from "./Button.module.css";

function Button(props) {
  const { type, disabled, onClick, children } = props;

  return (
    <>
      <button
        className={styles.btn}
        type={type}
        disabled={disabled}
        onClick={onClick}
      >
        {children}
      </button>
      <p>{children}</p>
    </>
  );
}

export default Button;
