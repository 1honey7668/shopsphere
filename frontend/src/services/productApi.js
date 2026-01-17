import axios from "axios";
import {getToken}  from "../utils/auth";

const API = "http://localhost:5000/api/product";

export const fetchAllProducts = async () => {
  const token = getToken();
  console.log("api service");

  const { data } = await axios.get(`${API}/showAllProduct`, {
    headers: {
      Authorization: `Bearer ${token}`,
      
    },
  });

  console.log(data);
  return data;
};

export default fetchAllProducts;
