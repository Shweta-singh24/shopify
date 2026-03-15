import { Star } from "lucide-react";

const RatingStars = ({ rating, reviews }) => {
  return (
    <div className="rating-row">
      <Star size={16} fill="currentColor" />
      <span>{rating}</span>
      <span className="muted">({reviews} reviews)</span>
    </div>
  );
};

export default RatingStars;