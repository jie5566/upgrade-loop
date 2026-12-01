import React from "react";
import { DotMatrixButton } from "./DotMatrixButton";

export interface ProductPlinthCardProps {
  name: string;
  price: string;
  imageSrc: string;
  imageAlt: string;
  rating?: string;
  ctaLabel?: string;
  onExplore?: () => void;
}

/**
 * Flat #f9f9f9 borderless 0px product plinth card for Transparent's 3-column gallery.
 */
export const ProductPlinthCard: React.FC<ProductPlinthCardProps> = ({
  name,
  price,
  imageSrc,
  imageAlt,
  rating,
  ctaLabel = "Explore",
  onExplore,
}) => {
  return (
    <article className="t-plinth-card">
      <div className="t-plinth-card__top">
        {rating ? <span className="t-caption">{rating} ★★★★★</span> : null}
      </div>

      <div className="t-plinth-card__stage">
        <img src={imageSrc} alt={imageAlt} />
      </div>

      <div className="t-plinth-card__info">
        <div className="t-plinth-card__meta">
          <span className="t-caption">{name}</span>
          <span className="t-caption">{price}</span>
        </div>
        <DotMatrixButton onClick={onExplore}>{ctaLabel}</DotMatrixButton>
      </div>
    </article>
  );
};
