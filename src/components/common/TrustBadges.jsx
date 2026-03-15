import { ShieldCheck, Truck, BadgePercent } from "lucide-react";

const TrustBadges = () => {
  return (
    <div className="trust-badges">
      <div className="trust-item">
        <Truck size={18} />
        <span>Free shipping above ₹999</span>
      </div>
      <div className="trust-item">
        <ShieldCheck size={18} />
        <span>Secure checkout</span>
      </div>
      <div className="trust-item">
        <BadgePercent size={18} />
        <span>Easy returns & offers</span>
      </div>
    </div>
  );
};

export default TrustBadges;