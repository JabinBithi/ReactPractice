import { useEffect, useState } from "react";
import type { Product } from "../../models/Product";
import "./productEdit.css";
import {
  getProductById,
  updateProduct,
} from "../../services/productService";
import { useNavigate, useParams } from "react-router-dom";

import { FaSave, FaArrowLeft } from "react-icons/fa";

function ProductEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [product, setProduct] = useState<Product>({
    id: 0,
    rollNo: "",
    gsm: "",
    width: "",
    colorFastness: "",
    pillingTest: "",
    twist: "",
  });

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    try {
      if (!id) return;

      const data = await getProductById(Number(id));
      setProduct(data);
      console.log("Product loaded:", data);
    } catch (error) {
      console.error(error);
      alert("Failed to load product");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await updateProduct(product.id, product);

      alert("Product updated successfully");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Failed to update product");
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Product</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Roll No</label>
          <input
            type="text"
            name="rollNo"
            value={product.rollNo}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>GSM</label>
          <input
            type="text"
            name="gsm"
            value={product.gsm}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Width</label>
          <input
            type="text"
            name="width"
            value={product.width}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Color Fastness</label>
          <select
            name="colorFastness"
            value={product.colorFastness}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option value="GRADE_3">Grade 3</option>
            <option value="GRADE_4">Grade 4</option>
            <option value="GRADE_5">Grade 5</option>
          </select>
        </div>

        <div className="form-group">
          <label>Pilling Test</label>
          <select
            name="pillingTest"
            value={product.pillingTest}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option value="PASS">Pass</option>
            <option value="FAIL">Fail</option>
          </select>
        </div>

        <div className="form-group">
          <label>Twist</label>
          <select
            name="twist"
            value={product.twist}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option value="PASS">Pass</option>
            <option value="FAIL">Fail</option>
          </select>
        </div>

        <button
          type="submit"
          style={{
            marginRight: "60px",
            color: "white",
            backgroundColor: "#007BFF",
            border: "none",
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          <FaSave /> Update Product
        </button>

        <button
          type="button"
          style={{
            marginRight: "10px",
            color: "white",
            backgroundColor: "#ff4d00",
            border: "none",
            padding: "10px 20px",
            cursor: "pointer",
          }}
          onClick={() => navigate("/")}
        >
          <FaArrowLeft /> Back to List
        </button>
      </form>
    </div>
  );
}

export default ProductEdit;