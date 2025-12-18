import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import CategoryGrid from "./components/CategoryGrid";
import PromoBannerGrid from "./components/PromoBannerGrid";
import Footer from "./components/Footer";
import ProductDetails from "./components/ProductDetails";
import Whitelisted from "./components/whitelisted";
import Login from "./components/Login";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showLogin, setShowLogin] = useState(false); 

  return (
    <div className="App">
  
      <Header onLoginClick={() => setShowLogin(true)} />

      
      {!selectedProduct && (
        <>
          <CategoryGrid onSelect={setSelectedProduct} />
        <PromoBannerGrid onSelect={setSelectedProduct} />
          <Whitelisted onSelect={setSelectedProduct} />
        </>
      )}
     
      {selectedProduct && (
        <ProductDetails
      product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
        />
      )}

      {!selectedProduct && <Footer />}

        {showLogin && (
        <Login onClose={() => setShowLogin(false)} />
      )}
    </div>
  );
}

export default App;
