import { useEffect, useState } from "react";

import Image from "./assets/slice_background.jpg";
import Footer from './components/Footer.jsx';
import ImageSlice from "./components/Slice/ImageSlice2.jsx";
import Title from "./components/Title.jsx";
import Card from "./components/Card/Card.jsx";
import PieceCake from "./assets/pieces-cake.jpg";
import CakeIcon from "./assets/cake-icon.png";
import PastryIcon from "./assets/pastries.png";
import SaltyIcon from "./assets/saltyPastries.png";

import CategoryOptions from "./components/CategoryOption.jsx";

const Productos = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/products/get-all-products");
        const data = await response.json();

        console.log("Respuesta completa de la API:", data);
        console.table(data);

        setProducts(data);
      } catch (error) {
        console.error("Error cargando los productos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <ImageSlice image={Image} />

      <div className="flex flex-col items-center justify-center">
        <div className="flex justify-center flex-col sm:flex-row w-full max-w-7xl">
          <CategoryOptions
            category="Pasteles"
            image={CakeIcon}
            description="Deliciosos pasteles preparados con ingredientes de calidad."
          />

          <CategoryOptions
            category="Pan Dulce"
            image={PastryIcon}
            description="Delicioso pan dulce preparado con ingredientes de calidad."
          />

          <CategoryOptions
            category="Salados"
            image={SaltyIcon}
            description="Deliciosos productos salados preparados con ingredientes de calidad."
          />
        </div>
      </div>

      <Title text="Nuestros Productos" />

      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-15 lg:max-w-7xl lg:px-8">
        {loading ? (
          <p className="text-center text-gray-500">Cargando productos...</p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">



            {products.map((product) => {
              // Limpia el `./` inicial si la API envía "./assets/imagen.jpg" -> "/assets/imagen.jpg"
              const cleanImagePath = product.image
                ? product.image.replace(/^\.\//, "/")
                : "/assets/loading.webp";

              return (
                <Card
                  key={product.id || product.nameProduct}
                  img={cleanImagePath}
                  title={product.nameProduct}
                  description={product.description}
                  price={`$${product.price}`}
                />
              );
            })}

          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Productos;