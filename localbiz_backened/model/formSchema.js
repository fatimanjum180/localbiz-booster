const mongoose = require("mongoose");

const FormSchema = new mongoose.Schema({
    businessName: { type: String, required: true },
    phone: { type: String, required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
}, { collection: "formData" });

const Form = mongoose.model("Form", FormSchema);

module.exports = Form;