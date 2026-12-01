import React from "react";

export interface PipeListItem {
  label: string;
  value: string;
}

export interface PipeListProps {
  items: PipeListItem[];
  activeValue?: string;
  onSelect?: (value: string) => void;
}

/**
 * Inline pipe-separated ("|") switcher or metadata trail (e.g., "Black | White | Red").
 * Active item receives a 1px solid #000000 bottom hairline — no pills or badges.
 */
export const PipeList: React.FC<PipeListProps> = ({
  items,
  activeValue,
  onSelect,
}) => {
  return (
    <div className="t-pipe-list" role={onSelect ? "group" : undefined}>
      {items.map((item, idx) => {
        const isActive = activeValue === item.value;
        return (
          <React.Fragment key={item.value}>
            {idx > 0 ? (
              <span className="t-pipe-list__sep" aria-hidden="true">
                |
              </span>
            ) : null}
            {onSelect ? (
              <button
                type="button"
                className={`t-pipe-list__item ${
                  isActive ? "t-pipe-list__item--active" : ""
                }`.trim()}
                aria-pressed={isActive}
                onClick={() => onSelect(item.value)}
              >
                {item.label}
              </button>
            ) : (
              <span
                className={isActive ? "t-pipe-list__item--active" : undefined}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
