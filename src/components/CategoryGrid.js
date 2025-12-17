// ✅ IMPORTS MUST BE AT THE TOP
import img1 from "../assets/10 (1).png";
import img2 from "../assets/10 (2).png";
import img3 from "../assets/10 (3).png";
import img4 from "../assets/10 (4).png";
import img5 from "../assets/10 (5).png";
import img6 from "../assets/10 (6).png";
import img7 from "../assets/10 (7).png";
import img8 from "../assets/10 (8).png";
import img9 from "../assets/10 (9).png";
import img10 from "../assets/10 (10).png";

export default function CategoryGrid({ onSelect }) {
  const items = [
    {
      img: img1,
      title: "Monitor",
      subtitle: "From ₹8,279",
      price: "₹8,279",
      offer: "Up to 35% Off",
      desc: "Full HD Monitor | Eye Care | Slim Bezel Design",
    },
    {
      img: img2,
      title: "Mirrorless Camera",
      subtitle: "Shop Now!",
      price: "₹42,999",
      offer: "Save ₹8,000",
      desc: "24MP | 4K Video | Compact & Lightweight",
    },
    {
      img: img3,
      title: "Smartwatch",
      subtitle: "From ₹1,399",
      price: "₹1,399",
      offer: "Min. 40% Off",
      desc: "Fitness Tracking | Long Battery Life",
    },
    {
      img: img4,
      title: "Headphones",
      subtitle: "Grab Now",
      price: "₹2,499",
      offer: "Extra 20% Off",
      desc: "Noise Cancellation | Deep Bass",
    },
    {
      img: img5,
      title: "Printer",
      subtitle: "From ₹2,336",
      price: "₹2,336",
      offer: "Special Price",
      desc: "Inkjet & Laser | Home & Office Use",
    },
    {
      img: img6,
      title: "Laptop",
      subtitle: "From ₹29,999",
      price: "₹29,999",
      offer: "No Cost EMI Available",
      desc: "Intel / Ryzen | SSD | Lightweight",
    },
    {
      img: img7,
      title: "Camera",
      subtitle: "Explore",
      price: "₹18,999",
      offer: "Festival Deal",
      desc: "DSLR & Mirrorless | High Clarity",
    },
    {
      img: img8,
      title: "Smart Watches",
      subtitle: "From ₹999",
      price: "₹999",
      offer: "Best Seller",
      desc: "Health Tracking | Stylish Design",
    },
    {
      img: img9,
      title: "Earbuds",
      subtitle: "Best Deals",
      price: "₹1,299",
      offer: "Flat 50% Off",
      desc: "True Wireless | Fast Charging",
    },
    {
      img: img10,
      title: "Accessories",
      subtitle: "Shop Now",
      price: "₹499",
      offer: "Combo Offer",
      desc: "Cables, Chargers & Mobile Accessories",
    },
  ];

  return (
    <section className="bg-white p-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {items.map((item, index) => (
          <div
            key={index}
            onClick={() => onSelect && onSelect(item)}
            className="flex flex-col items-center text-center cursor-pointer hover:scale-105 transition"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-28 h-28 object-contain"
            />
            <p className="mt-2 text-sm font-medium">{item.title}</p>
            <p className="text-sm font-semibold">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
