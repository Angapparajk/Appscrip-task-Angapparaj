import React, { useEffect, useState } from "react";
import axios from "axios"; 
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import './index.css';

const ProductCard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="product-grid">
      {products.map((item) => (
        <div key={item.id} className="product-card">
          <img src={item.image} alt={item.title} />
          <div className="title-favorites">
            <h3>{item.title}</h3>
            <FavoriteBorderOutlinedIcon />
          </div>
          
          <p>₹{item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductCard;