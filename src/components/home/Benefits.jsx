import { BadgePercent, ShieldCheck, Truck } from "lucide-react";
import SectionTitle from "../common/SectionTitle";

const Benefits = () => {
  const items = [
    {
      icon: <Truck size={24} />,
      title: "Fast Delivery",
      text: "Quick dispatch and reliable shipping on every order.",
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Secure Checkout",
      text: "Safe shopping experience with trusted payment flow.",
    },
    {
      icon: <BadgePercent size={24} />,
      title: "Offers & Savings",
      text: "Enjoy discounts, bundles, and seasonal deals.",
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          title="Why Shop With Us"
          subtitle="A premium experience from browsing to checkout."
        />
        <div className="benefit-grid">
          {items.map((item, index) => (
            <div className="benefit-card" key={index}>
              <div className="benefit-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;