
import React,{useState} from 'react'
import "./ItemForm.css";
const API_URL = "http://localhost:8080/api/items";

const ItemForm = () => {
   const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [itemId, setItemId] = useState("");
  const [result, setResult] = useState("");

  const addItem = async () => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        description,
        price: Number(price)
      })
    });

    if (!response.ok) {
      throw new Error("Failed to add item");
    }

    const data = await response.json();
    setResult(JSON.stringify(data, null, 2));

    alert(" Item added successfully!");

    // optional: clear form
    setName("");
    setDescription("");
    setPrice("");
  } catch (error) {
    alert(" Error adding item");
    console.error(error);
  }
};

    

  const getItem = async () => {
    const response = await fetch(`${API_URL}/${itemId}`);
    const text = await response.text();
    setResult(text);
  };
  return (
     <div className="container">
      <h1>Item Manager</h1>

      <div className="card">
        <h3>Add Item</h3>
        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />
        <button onClick={addItem}>Add Item</button>
      </div>

      <div className="card">
        <h3>Get Item by ID</h3>
        <input
          type="number"
          placeholder="Item ID"
          value={itemId}
          onChange={e => setItemId(e.target.value)}
        />
        <button onClick={getItem}>Get Item</button>
      </div>

      <pre className="output">{result}</pre>
    </div>
  );
  
}

export default ItemForm