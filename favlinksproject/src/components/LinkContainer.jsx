import Table from "./Table";
import Form from "./Form";

import { useState, useEffect } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE;

function LinkContainer() {
    const [favLinks, setFavLinks] = useState([]);

    // GET ALL LINKS on page load
    useEffect(() => {
        fetch(`${API_BASE}/links`)
            .then(res => res.json())
            .then(data => setFavLinks(data))
            .catch(err => console.error("GET ERROR:", err));
    }, []);

    // DELETE link
    const handleRemove = (id) => {
        fetch(`${API_BASE}/links/${id}`, { method: "DELETE" })
            .then(() => {
                setFavLinks(prev => prev.filter(link => link.id !== id));
            })
            .catch(err => console.error("DELETE ERROR:", err));
    };

    // ADD link (POST)
    const handleSubmit = (favLink) => {
        fetch(`${API_BASE}/links`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(favLink)
        })
        .then(res => res.json())
        .then(newLink => {
            setFavLinks(prev => [...prev, newLink]);
        })
        .catch(err => console.error("POST ERROR:", err));
    };

    return (
        <div>
            <h1>My Favorite Links</h1>
            <p>Add a new link with a name and URL to the table!</p>

            <Table data={favLinks} removeLink={handleRemove} />

            <h1>Add New</h1>
            <Form onNewLink={handleSubmit} />
        </div>
    );
}

export default LinkContainer;
