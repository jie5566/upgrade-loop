import React from "react";

export interface SolidButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * black: ink transaction button (default).
   * white: inverse, for dark panels.
   * key: the rust key button. At most one per screen, only for the step that
   * commits a decision (publish, submit, place order).
   */
  variant?: "black" | "white" | "key";
  fullWidth?: boolean;
}

/** Placeholder solid square button. No radius, no shadow, no gradient. */
export const SolidButton: React.FC<SolidButtonProps> = ({
  variant = "black",
  fullWidth = false,
  className = "",
  type = "button",
  children,
  ...rest
}) => {
  const classes = [
    "t-cta-button",
    variant === "white" ? "t-cta-button--white" : "",
    variant === "key" ? "t-cta-button--key" : "",
    fullWidth ? "t-cta-button--full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
};
