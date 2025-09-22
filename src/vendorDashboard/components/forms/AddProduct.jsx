import React, { useState } from 'react'
import { API_URL } from '../../data/apiPath';

const AddProduct = () => {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState([]);
  const [bestSeller, setBestSeller] = useState(false);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);

  const handleCategoryChange = (e) => {
        const value = e.target.value;
        if(category.includes(value)){
            setCategory(category.filter((item) => item !== value));
        } else {
            setCategory([...category, value]); // ... spread operator to add new value
        }
    }

  const handleBestSeller = (e) => {
  setBestSeller(e.target.value === "true");
};

  const handleImageUpload = (e)=>{
        const selectedImage = e.target.files[0];
        setFile(selectedImage);
    }

const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const loginToken = localStorage.getItem("loginToken");
      const firmId = localStorage.getItem("firmId");

      if (!loginToken) {
        alert("You are not logged in. Please log in first.");
        return;
      }
      if (!firmId || firmId === "null" || firmId === "undefined") {
        alert("No firm selected. Please select or create a firm before adding a product.");
        return;
      }

      const formData = new FormData();
      formData.append("productName", productName);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("image", file);
      formData.append("bestSeller", bestSeller);

      category.forEach((value) => {
        formData.append("category", value);
      });

      const response = await fetch(`${API_URL}product/add-product/${firmId}`, {
        method: "POST",
        headers: { 'token': loginToken },
        body: formData
      });
      const data = await response.json();
      if (response.ok) {
        console.log("Product added successfully:", data);
        setProductName("");
        setDescription("");
        setPrice("");
        setCategory([]);
        setBestSeller(false);
        setImage(null);
        alert("Product added successfully");
      }
    } catch (error) {
      alert("Failed to add product");
    }
}

  return (
    <div className="firmSection foodapp-section">
      <form className="tableForm professional-card foodapp-card" onSubmit={handleAddProduct}>
        <h3>Add Product</h3>
        <label className="foodapp-label">Product Name</label>
        <input className="professional-input foodapp-input" type="text" name="productName" onChange={(e) => setProductName(e.target.value)} />
       
        <label className="foodapp-label">Price</label>
        <input className="professional-input foodapp-input" type="number" name="price" onChange={(e) => setPrice(e.target.value)} />
        <label className="foodapp-label">Category</label>
        <div className="inputsContainer">
          <div className="checkboxContainer">
            <label> Veg</label>
            <input type="checkbox" name="category" value="veg" checked={category.includes("veg")} onChange={handleCategoryChange} />
          </div>
          <div className="checkboxContainer">
            <label> Non-Veg</label>
            <input type="checkbox" name="category" value="non-veg" checked={category.includes("non-veg")} onChange={handleCategoryChange} />
          </div>
        </div>
        {/* <input className="professional-input foodapp-input" type="text" name="category" onChange={handleCategoryChange} /> */}
        <div className="checkInp">
          <label>Best Seller</label>
          <div className="inputsContainer">
            <div className="checkboxContainer">
              <label>Yes</label>
              <input type="radio"  value="true" checked={bestSeller === true} onChange={handleBestSeller} />
            </div>
            <div className="checkboxContainer">
              <label>No</label>
              <input type="radio"  value="false" checked={bestSeller === false} onChange={handleBestSeller} />
            </div>
          </div>
        </div>
        <label>Description</label>
        <input type="text" name="description" onChange={(e) => setDescription(e.target.value)} />
        <label className="foodapp-label">Product Image</label>
        <input className="foodapp-input" type="file" name="file" onChange={handleImageUpload} />
        <br />
        <div className="btnSubmit">
          <button className="btnSubmit professional-btn foodapp-btn" type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default AddProduct