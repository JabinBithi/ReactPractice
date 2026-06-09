import { useEffect, useState } from "react";
import type { Product } from "../../models/Product";
import { deleteProduct, getProducts } from "../../services/productService";
import "./ProductList.css";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa"; 
import { FaEdit } from "react-icons/fa";

function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
      
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
  if (!window.confirm("Are you sure you want to delete this product?")) {
    return;
  }

  try {
    await deleteProduct(id);
    alert("Product deleted successfully");

    loadProducts(); // reload table
  } catch (error) {
    console.error(error);
    alert("Failed to delete product");
  }
};
const navigate = useNavigate();
  if (loading) return <h2>Loading...</h2>;

    return (
      <div className="container">
        <h1>Fabric Test Report</h1>
  <div className="container">
      <div className="header">

        <button
          className="add-btn"
          onClick={() => navigate("/product-add")}
        >
          <FaPlus /> Add Product
        </button>
      </div>

      <table className="product-table">
        {/* table code */}
      </table>
    </div>
      <table className="product-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>GSM</th>
            <th>Width</th>
            <th>Color Fastness</th>
            <th>Pilling Test</th>
            <th>Twist</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((item) => (
            <tr key={item.id}>
              <td>{item.rollNo}</td>
              <td>{item.gsm}</td>
              <td>{item.width}</td>
              <td>{item.colorFastness}</td>
              <td>{item.pillingTest}</td>
              <td>{item.twist}</td>
             <td>
                  <button
                    className="edit-btn"
                    onClick={() => navigate(`/product-edit/${item.id}`)}
                  >
                    <FaEdit /> Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    🗑 Delete
                  </button>
                </td>
            </tr>
          ))}
        </tbody>
      </table>
      
    </div>
  );
}

export default ProductList;