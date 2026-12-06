import "../../styles/button.css";

export const Button = ({ className = "", type = "button", ...props }) => {
  return (
    <button type={type} className={`btn ${className}`.trim()} {...props} />
  );
};
