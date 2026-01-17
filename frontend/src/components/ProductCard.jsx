const ProductCard = ({ product }) => {
  const imageUrl = product.images?.[0]?.url
    ? `http://localhost:5000/${product.images[0].url}`
    : "/placeholder.png";

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      
      {/* Image */}
      <div className="h-52 w-full overflow-hidden">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 truncate">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-indigo-600">
            ₹{product.price}
          </span>

          <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full">
            {product.category}
          </span>
        </div>

        <button className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg text-sm font-medium transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
