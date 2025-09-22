import React, { useState, useEffect } from 'react';
import { API_URL } from '../data/apiPath';

const AllProducts = () => {
    const [products, setProducts] = useState([]);

    const productsHandler = async () => {
        const firmId = localStorage.getItem('firmId');
        try {
            const response = await fetch(`${API_URL}product/${firmId}/products`);
            const newProductsData = await response.json();
            setProducts(newProductsData.products);
            console.log(newProductsData);
        } catch (error) {
            console.error("Failed to fetch products:", error);
            alert("Failed to fetch products");
        }

    }

    useEffect(() => { //update the documents(it refreshes the page)
        productsHandler();
        console.log('this is use effect');
    }, []) //[] to avoid infinite loop(empty dependency array)

    const deleteProductId = async (productId) => {
        try {
            // Correct route: DELETE /product/:productId
            const response = await fetch(`${API_URL}product/${productId}`, {
                method: 'DELETE',
                headers: {
                  'token': localStorage.getItem('loginToken') || ''
                }
            });
            if (response.ok) {
                setProducts(products.filter(product => product._id !== productId));
                
                alert("Product deleted successfully");
            } else {
                alert("Failed to delete product");
            }
        } catch (error) {
            console.error("Failed to delete product:", error);
            alert("Failed to delete product");
        }

    }


    return (
        <div>
            {!products ? (
                <p>No products Added.</p>
            ) : (
                <table className="product-table">
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Price</th>
                            <th>Image</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((item) => {
                            return (
                                <>
                                    <tr key={item._id}>
                                        <td>{item.productName}</td>
                                        <td>{item.price}</td>
                                        <td>
                                            {item.image && (
                                                <img src={`${API_URL}uploads/${item.image}`} alt={item.productName}
                                                    style={{ width: '100px', height: '100px' }}
                            
                                                />
                                            )}
                                        </td>
                                        <td>
                                            <button onClick={() => deleteProductId(item._id)}>Delete</button>
                                        </td>
                                    </tr>
                                </>
                            )
                        })}
                    </tbody>
                </table>
            )}
        </div>
    )
}

export default AllProducts