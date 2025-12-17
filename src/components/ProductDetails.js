export default function ProductDetails({ product, onBack }) {
  if (!product) return null;

  return (
    <div className="p-8 flex flex-col md:flex-row gap-10 bg-white">
      
      {/* Image */}
      <div className="md:w-1/2 flex justify-center">
        <img
          src={product.img}
          alt={product.title}
          className="w-full max-w-md object-contain"
        />
      </div>

      {/* Info */}
      <div className="md:w-1/2">
        <h1 className="text-2xl font-semibold">
          {product.title}
        </h1>

        {/* ✅ PRICE FIX */}
        <p className="text-green-600 text-3xl font-bold mt-2">
          {product.price || product.offer}
        </p>

        <p className="text-gray-600 mt-3">
          {product.desc}
        </p>

        <div className="mt-6 flex gap-4">
          <button className="bg-orange-500 text-white px-6 py-2 rounded">
            Add to Cart
          </button>
          <button className="bg-red-500 text-white px-6 py-2 rounded">
            Buy Now
          </button>
        </div>

        <button
          onClick={onBack}
          className="block mt-6 text-blue-600"
        >
          ← Back to categories
        </button>
      </div>
    </div>
  );
}
