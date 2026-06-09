import { Routes, Route } from "react-router-dom";
import ProductList from "./pages/ProductList/ProductList";
import ProductAdd from "./pages/ProductAdd/ProductAdd";
import ProductEdit from "./pages/productEdit/productEdit";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ProductList />} />
      <Route path="/product-add" element={<ProductAdd />} />
      <Route path="/product-edit/:id" element={<ProductEdit />} />
    </Routes>
  );
}

export default App;