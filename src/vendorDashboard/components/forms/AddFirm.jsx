import React, { useState } from 'react'
import { API_URL } from '../../data/apiPath';
import { data } from 'react-router-dom';

const AddFirm = () => {
    const [firmName, setFirmName] = useState("");
    const [area, setArea] = useState("");
    const [category, setCategory] = useState([]);
    const [region, setRegion] = useState([]);
    const [offer, setOffer] = useState("");
    const [file, setFile] = useState(null);

    const handleCategoryChange = (e) => {
        const value = e.target.value;
        if(category.includes(value)){
            setCategory(category.filter((item) => item !== value));
        } else {
            setCategory([...category, value]); // ... spread operator to add new value
        }
    }

    const handleRegionChange = (e) => {
        const value = e.target.value;
        if(region.includes(value)){
            setRegion(region.filter((item) => item !== value));
        } else {
            setRegion([...region, value]); // ... spread operator to add new value
        }
    }

    const handleImageUpload = (e)=>{
        const selectedImage = e.target.files[0];
        setFile(selectedImage);
    }

    const handleFirmSubmit = async (e) => {
        e.preventDefault();
        try {
            const loginToken = localStorage.getItem("loginToken");
            if (!loginToken) {
                alert("Please login first.");
                return;
            }
            const formData = new FormData();
            formData.append("firmname", firmName); // changed to match backend
            formData.append("area", area);
            formData.append("offer", offer);
            formData.append("image", file);
            category.forEach((value) => {
                formData.append("category", value);
            });
            region.forEach((value) => {
                formData.append("region", value);
            });

            const response = await fetch(`${API_URL}firm/add-firm`, {
                method: "POST",
                headers: {
                    'token': `${loginToken}`
                },
                body: formData
            });
            let data;
            try {
                data = await response.json();
            } catch (jsonError) {
                alert("Server error: Could not parse response.");
                return;
            }
            if (response.ok) {
                console.log(data);
                setFirmName("");
                setArea("");
                setCategory([]);
                setRegion([]);
                setOffer("");
                setFile(null);
                alert("Firm added successfully");
                // Try to get firmId from data.firm._id or data.firmId
                const firmId = data.firmId || (data.firm && data.firm._id);
                if (firmId) {
                    console.log("Firm ID:", firmId);
                    localStorage.setItem("firmId", firmId);
                }
            }else if(data.message === "Vendor can add only one firm"){
                alert("firm Exists. Only 1 firm can be added");
            } else {
                alert("Failed to add firm: " + (data?.message || "Unknown error"));
            }
        } catch (error) {
            console.error("Failed to adding firm:", error);
        }
    }

    return (
        <div className="firmSection foodapp-section">
            <form className="tableForm professional-card foodapp-card" onSubmit={handleFirmSubmit}>
                <h3>Add Firm</h3>
                <label className="foodapp-label">Firm Name</label>
                <input className="professional-input foodapp-input" type="text" name='firmName' value={firmName} onChange={(e) => setFirmName(e.target.value)} />
                <label className="foodapp-label">Area</label>
                <input className="professional-input foodapp-input" type="text" name='area' value={area} onChange={(e) => setArea(e.target.value)} />
                <div className="checkInp">
                    <label >Category</label>
                    <div className="inputsContainer">
                        <div className="checkboxContainer">
                            <label>Veg</label>
                            <input type="checkbox" checked={category.includes("veg")} value="veg" onChange={handleCategoryChange} />
                        </div>
                        <div className="checkboxContainer">
                            <label>Non-Veg</label>
                            <input type="checkbox" checked={category.includes("non-veg")} value="non-veg" onChange={handleCategoryChange} />
                        </div>
                    </div>

                </div>
                <label className="foodapp-label">Offer</label>
                <input className="professional-input foodapp-input" type="text" name='offer' value={offer} onChange={(e) => setOffer(e.target.value)} />
                <div className="checkInp">
                    <label >Region</label>
                    <div className="inputsContainer">
                        <div className="checkboxContainer">
                            <label>South Indian</label>
                            <input type="checkbox" value="south-indian" checked={region.includes("south-indian" )} onChange={handleRegionChange} />
                        </div>
                        <div className="checkboxContainer">
                            <label>North Indian</label>
                            <input type="checkbox" value="north-indian" checked={region.includes("north-indian")} onChange={handleRegionChange} />
                        </div>
                        <div className="checkboxContainer">
                            <label>Chinese</label>
                            <input type="checkbox" value="chinese" checked={region.includes("chinese")} onChange={handleRegionChange} />
                        </div>
                        <div className="checkboxContainer">
                            <label>Bakery</label>
                            <input type="checkbox" value="bakery" checked={region.includes("bakery")} onChange={handleRegionChange} />
                        </div>
                    </div>

                </div>

                <label className="foodapp-label">Firm Image</label>
                <input className="foodapp-input" type="file" name="image" onChange={handleImageUpload} />
                <br />
                <div className="btnSubmit">
                    <button className="btnSubmit professional-btn foodapp-btn" type="submit">Submit</button>
                </div>

            </form>
        </div>
    )
}

export default AddFirm