const Button = ({ children, onClick, fullWidth = false, outline = false }) => {
  return (
    <button
      onClick={onClick}
      className={`btn ${outline ? "btn-outline" : "btn-primary"} ${
        fullWidth ? "w-full" : ""
      }`}
    >
      {children}
    </button>
  );
};

export default Button;