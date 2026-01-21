// frontend/src/pages/ManageRecipes.js
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/recipes";

const ManageRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [imageFile, setImageFile] = useState(null);
  

  // Fetch all recipes
  const loadRecipes = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get(API, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setRecipes(res.data.data); // recipes are in res.data.data
  };

  useEffect(() => {
    loadRecipes();
  }, []);

  // Create new recipe with image
  const addRecipe = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", desc);
    if (imageFile) formData.append("image", imageFile);

    await axios.post(API, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    // Reset form
    setTitle("");
    setDesc("");
    setImageFile(null);

    loadRecipes();
  };

  // Delete recipe
  const deleteRecipe = async (id) => {
    const token = localStorage.getItem("token");

    await axios.delete(`${API}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    loadRecipes();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Manage Recipes</h2>

      <form onSubmit={addRecipe} style={{ marginBottom: "20px" }}>
        <input
          value={title}
          placeholder="Recipe Title"
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          value={desc}
          placeholder="Description"
          onChange={(e) => setDesc(e.target.value)}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />
        <button type="submit">Add</button>
      </form>

      <h3>All Recipes</h3>
      <ul>
        {recipes.map((r) => (
          <li key={r._id} style={{ marginBottom: "10px" }}>
            <strong>{r.title}</strong> — {r.description}
            {r.image && (
              <div>
                <img
                  src={`http://localhost:5000/uploads/${r.image}`}
                  alt={r.title}
                  style={{ width: "150px", marginTop: "5px" }}
                />
              </div>
            )}
            <button
              style={{ marginLeft: "10px", marginTop: "5px" }}
              onClick={() => deleteRecipe(r._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageRecipes;
