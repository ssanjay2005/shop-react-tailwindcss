import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import CategoryGrid from "./components/CategoryGrid";
import PromoBannerGrid from "./components/PromoBannerGrid";
import Footer from "./components/Footer";
import ProductDetails from "./components/ProductDetails";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="App">
      <Header />

      {/* Show grids ONLY when no product is selected */}
      {!selectedProduct && (
        <>
          <CategoryGrid onSelect={setSelectedProduct} />

          <PromoBannerGrid onSelect={setSelectedProduct} />
        </>
      )}

      {/* Show product details on click */}
      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
