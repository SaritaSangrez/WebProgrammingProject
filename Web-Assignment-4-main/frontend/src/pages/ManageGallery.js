import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/gallery";

const ManageGallery = () => {
  const [images, setImages] = useState([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  const loadImages = async () => {
    const res = await axios.get(API);
    setImages(res.data.data); // fix: backend response is { data: [...] }
  };

  useEffect(() => {
    loadImages();
  }, []);

  const addImage = async (e) => {
    e.preventDefault();
    if (!file) return alert("Select an image");

    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("title", title);
    formData.append("image", file);

    await axios.post(API, formData, {
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" }
    });

    setTitle(""); setFile(null);
    loadImages();
  };

  const deleteImage = async (id) => {
    const token = localStorage.getItem("token");
    await axios.delete(`${API}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    loadImages();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Manage Gallery</h2>

      <form onSubmit={addImage} style={{ marginBottom: "20px" }}>
        <input value={title} placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button type="submit">Add</button>
      </form>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {images.map((img) => (
          <div key={img._id}>
            {img.image && <img src={`http://localhost:5000/uploads/${img.image}`} alt={img.title} style={{ width: "100%", height: "150px", objectFit: "cover" }} />}
            <p>{img.title}</p>
            <button onClick={() => deleteImage(img._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageGallery;
