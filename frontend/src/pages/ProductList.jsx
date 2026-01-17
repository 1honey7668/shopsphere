  import { useEffect, useState } from "react";
import { fetchAllProducts } from "../services/productApi";
import ProductCard from "../components/ProductCard";
import "../styles/Product.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await fetchAllProducts();
        setProducts(Array.isArray(res.Products) ? res.Products : []);
      } catch (error) {
        console.error("PRODUCT FETCH ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  if (loading) return <h2>Loading products...</h2>;

  return (

  <div className="max-w-7xl mx-auto px-4 py-8">
  <h1 className="text-2xl font-bold mb-6">Products</h1>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {products.map((product) => (
      <ProductCard key={product._id} product={product} />
    ))}
  </div>
</div>


   
  );
};

export default Products;

  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  // import { useEffect, useState } from "react";
// import { fetchAllProducts } from "../services/productApi";
// import ProductCard from "../components/ProductCard";

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const getProducts = async () => {
//       try {
        
//         const res = await fetchAllProducts();
//         setProducts(Array.isArray(res.products) ? res.products : []);
//       } catch (error) {
//         console.error(error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     getProducts();
//   }, []);

//   if (loading) return <h2>Loading products...</h2>;

//   return (
//     <div className="products-container">
//       {products.length === 0 ? (
//         <h2>No products found</h2>
//       ) : (
//         products.map((product) => (
//           <ProductCard
//             key={product._id}
//             product={product}
//           />
//         ))
//       )}
//     </div>
//   );
// };

// export default Products;
