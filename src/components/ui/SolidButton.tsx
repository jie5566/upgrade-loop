import React from "react";

export interface SolidButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "black" | "white";
  fullWidth?: boolean;
}

/**
 * Transparent's monolithic 0px-radius solid CTA button (.cta-button).
 * Use for primary conversion/submission actions (Add to Cart, Explore, Send).
 */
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
