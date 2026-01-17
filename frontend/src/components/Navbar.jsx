
import logo from "../assets/logo.png";
import cartLogo from "../assets/cartLogo.png";
import profileLogo from "../assets/profileLogo.jpg";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between p-4 bg-black">
      <img src={logo} alt="shopsphere logo" className="h-30 w-20" />

      <input
        type="text"
        placeholder="search for product"
        className="border px-3 py-1 rounded"
      />

      <div className="flex items-center gap-3">
        <Link to="/login" className="text-white text-xl font-bold">Login</Link>
        <Link to="/signup" className="text-white text-xl font-bold" > Signup</Link>
  
        <button><img src={cartLogo} alt="cart" className="h-10" /></button>
       <button><img src={profileLogo} alt="profile" className="h-10 rounded-full" /></button> 
      </div>
    </div>
  );
};

export default Navbar;
