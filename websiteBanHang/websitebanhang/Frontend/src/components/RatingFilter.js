import React from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import "./RatingFilter.css";

const renderStars = (count) => {
  return Array(5).fill(0).map((_, i) =>
    i < count ? (
      <FaStar key={i} className="star-icon filled" />
    ) : (
      <FaRegStar key={i} className="star-icon empty" />
    )
  );
};

export default function RatingFilter({ onSelect }) {
  const ratings = [5, 4, 3, 2, 1];

  return (
    <div className="rating-filter">
      <h4>Đánh giá</h4>
      {ratings.map((star) => (
        <div
          key={star}
          className="rating-row"
          onClick={() => onSelect(star)}
        >
          {renderStars(star)} <span>Trở lên</span>
        </div>
      ))}
    </div>
  );
}
