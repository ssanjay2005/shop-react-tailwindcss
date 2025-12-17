export default function PromoBannerGrid() {
  const banners = [
    {
      brand: "WILDCRAFT",
      title: "Jackets, Sweatshirts",
      offer: "Min. 65% Off",
    },
    {
      brand: "MONTE CARLO",
      title: "Trendy sweaters",
      offer: "60–80% Off",
    },
    {
      brand: "LIBAS",
      title: "Trendy kurta sets",
      offer: "Min. 70% Off",
    },
    {
      brand: "SAFARI",
      title: "Trolley bags",
      offer: "Min. 80% Off",
    },
    {
      brand: "FOSSIL / CASIO",
      title: "Premium watches",
      offer: "Up to 55% Off",
    },
    {
      brand: "PUMA / ADIDAS",
      title: "Sports shoes, sneakers",
      offer: "Min. 70% Off",
    },
  ];

  return (
    <section className="bg-white p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {banners.map((item, index) => (
          <div
            key={index}
            className="p-6 rounded-xl text-white"
            style={{
              background:
                "linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)",
            }}
          >
            <span className="text-xs bg-white text-black px-2 py-1 rounded">
              {item.brand}
            </span>

            <h3 className="mt-4 text-xl font-semibold">
              {item.title}
            </h3>

            <p className="mt-2 text-lg font-bold">
              {item.offer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
