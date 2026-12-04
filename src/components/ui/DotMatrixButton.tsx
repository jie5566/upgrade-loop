import React from "react";

/**
 * Placeholder dash-frame controls.
 *
 * DashButton: ten 6 × 2px dashes ride the button edge and run clockwise on hover
 * or keyboard focus. Use it for exploring and secondary actions, never for a commit.
 * DashIconButton: 32 × 32, four dashes at the edge midpoints.
 *
 * The older names DotMatrixButton / DotIconButton are kept as aliases so existing
 * views keep working.
 */

export interface DashButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Label, sentence case. */
  children: React.ReactNode;
  /** Compact 120 × 32 size. */
  size?: "default" | "sm";
  /** Use on ink / ink-carbon panels. */
  onInk?: boolean;
  /** Kept for API compatibility with the old dot button; the dashes always run on hover. */
  spinOnHover?: boolean;
}

export const DashButton: React.FC<DashButtonProps> = ({
  children,
  size = "default",
  onInk = false,
  spinOnHover: _spinOnHover,
  className = "",
  type = "button",
  style,
  ...rest
}) => {
  const classes = [
    "ds-dash",
    size === "sm" ? "ds-dash--sm" : "",
    onInk ? "ds-dash--on-ink" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      // Labels in this app can be longer than the 160px spec width; let the button grow
      style={{ width: "auto", minWidth: size === "sm" ? 120 : 160, ...style }}
      {...rest}
    >
      <span className="ds-dash__frame" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} />
        ))}
      </span>
      <span className="ds-dash__label">{children}</span>
    </button>
  );
};

export interface DashIconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Line icon rendered inside the 32 × 32 frame. */
  children: React.ReactNode;
  /** Accessible label is required for icon-only controls. */
  "aria-label": string;
  /** Kept for API compatibility. */
  spinOnHover?: boolean;
}

export const DashIconButton: React.FC<DashIconButtonProps> = ({
  children,
  spinOnHover: _spinOnHover,
  className = "",
  type = "button",
  ...rest
}) => (
  <button type={type} className={["ds-icon-btn", className].filter(Boolean).join(" ")} {...rest}>
    <span className="ds-icon-btn__frame" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
    {children}
  </button>
);

/* Legacy aliases */
export const DotMatrixButton = DashButton;
export const DotIconButton = DashIconButton;
export type DotMatrixButtonProps = DashButtonProps;
export type DotIconButtonProps = DashIconButtonProps;
