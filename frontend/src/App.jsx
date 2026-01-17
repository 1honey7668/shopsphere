import SignupPage from "./pages/SignupPage";
import ProductList from "./pages/ProductList";
import LoginPage from "./pages/LoginPage";
import Home from "./pages/Home";
import {Routes , Route} from "react-router-dom";
import AddProduct from "./pages/AddProduct";
// bg-gradient-to-br from-slate-900 to-indigo-900

function App() {
  return (
    <div className="min-h-screen ">
     





     <Routes>

     <Route path="/" element={<Home/>} />
     <Route path="/login" element={<LoginPage/>} />
     <Route path="/signup" element={<SignupPage/>} />
     <Route path="/product" element={<ProductList/>} />
     <Route path="/add_Product" element={<AddProduct/>}/>


     </Routes>

    </div>
  );
}

export default App;
