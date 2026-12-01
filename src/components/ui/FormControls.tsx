import React from "react";

export interface UnderlineInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

/**
 * Bottom-border-only 1px solid #000000 input (0px radius, 48px height).
 */
export const UnderlineInput: React.FC<UnderlineInputProps> = ({
  error,
  className = "",
  ...rest
}) => {
  const classes = [
    "t-input-underline",
    error ? "t-input-underline--error" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div>
      <input className={classes} aria-invalid={Boolean(error)} {...rest} />
      {error ? (
        <div className="t-input-error-text" role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
};

export interface HairlineSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: Array<{ label: string; value: string }>;
}

/**
 * Boxed 1px solid #000000 sharp-corner dropdown select (0px radius).
 */
export const HairlineSelect: React.FC<HairlineSelectProps> = ({
  options,
  className = "",
  ...rest
}) => {
  return (
    <select className={`t-select-hairline ${className}`.trim()} {...rest}>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};
