const express = require("express");

// Create Express application
const app = express();

// Allow the server to read JSON data
app.use(express.json());

// Create an empty contacts array
let contacts = [];

// Test API route
app.get("/", (req, res) => {
    res.send("Welcome to Contact Management API!");
});

// GET API - View all contacts
app.get("/contacts", (req, res) => {
    res.json(contacts);
});

// POST API - Add a new contact
app.post("/contacts", (req, res) => {
    const { name, phone, email } = req.body;

    // Check required fields
    if (!name || !phone || !email) {
        return res.status(400).json({
            message: "Please provide name, phone and email"
        });
    }

    // Create a new contact
    const newContact = {
        id: Date.now(),
        name,
        phone,
        email
    };

    // Store contact in array
    contacts.push(newContact);

    res.status(201).json({
        message: "Contact added successfully!",
        contact: newContact
    });
});

// PUT API - Update an existing contact
app.put("/contacts/:id", (req, res) => {
    const id = Number(req.params.id);

    // Find the contact using its ID
    const contact = contacts.find(c => c.id === id);

    if (!contact) {
        return res.status(404).json({
            message: "Contact not found"
        });
    }

    // Update contact details
    const { name, phone, email } = req.body;

    if (name) contact.name = name;
    if (phone) contact.phone = phone;
    if (email) contact.email = email;

    res.json({
        message: "Contact updated successfully!",
        contact
    });
});

// DELETE API - Remove a contact
app.delete("/contacts/:id", (req, res) => {
    const id = Number(req.params.id);

    // Find the position of the contact in the array
    const index = contacts.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Contact not found" });
    }

    // Remove the contact from the array
    contacts.splice(index, 1);

    res.json({ message: "Contact deleted successfully!" });
});

// Start the server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});