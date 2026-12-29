import { useState } from "react";

const CATEGORIES = [
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];

const getTodayString = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const initialFormState = {
  itemName: "",
  description: "",
  reportType: "Lost",
  category: "Electronics",
  location: "",
  reportDate: getTodayString(),
  studentName: "",
  rollNumber: "",
  contactEmail: "",
};

function ItemForm({ onSubmit, submitting }) {
  const [formData, setFormData] = useState(initialFormState);
  const [formError, setFormError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (formError) {
      setFormError("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const requiredFields = [
      ["itemName", "Item name"],
      ["description", "Description"],
      ["location", "Location"],
      ["reportDate", "Report date"],
      ["studentName", "Student name"],
      ["rollNumber", "Roll number"],
      ["contactEmail", "Contact email"],
    ];

    for (const [key, label] of requiredFields) {
      if (!formData[key].trim()) {
        setFormError(`${label} is required.`);
        return;
      }
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.contactEmail.trim())) {
      setFormError("Please enter a valid contact email address.");
      return;
    }

    try {
      await onSubmit({
        itemName: formData.itemName.trim(),
        description: formData.description.trim(),
        reportType: formData.reportType,
        category: formData.category,
        location: formData.location.trim(),
        reportDate: formData.reportDate,
        studentName: formData.studentName.trim(),
        rollNumber: formData.rollNumber.trim(),
        contactEmail: formData.contactEmail.trim(),
      });
      setFormData({ ...initialFormState, reportDate: getTodayString() });
    } catch (error) {
      setFormError(error.message || "Could not submit report.");
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {formError && <div className="alert alert-error">{formError}</div>}

      <div className="type-toggle-group">
        <span className="field-label">Report Type</span>
        <div className="type-toggle">
          <button
            type="button"
            className={`toggle-btn ${formData.reportType === "Lost" ? "active-lost" : ""}`}
            onClick={() => handleChange({ target: { name: "reportType", value: "Lost" } })}
          >
            Lost Item
          </button>
          <button
            type="button"
            className={`toggle-btn ${formData.reportType === "Found" ? "active-found" : ""}`}
            onClick={() => handleChange({ target: { name: "reportType", value: "Found" } })}
          >
            Found Item
          </button>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="itemName">Item Name</label>
          <input
            id="itemName"
            name="itemName"
            type="text"
            placeholder="e.g., Blue HP Laptop Charger"
            value={formData.itemName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g., Central Library, 2nd Floor"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reportDate">Date</label>
          <input
            id="reportDate"
            name="reportDate"
            type="date"
            value={formData.reportDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Add identifying details like color, brand, stickers, or where exactly you saw it..."
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-divider" />
      <h3 className="form-section-title">Reporter Details</h3>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="studentName">Student Name</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            placeholder="Full name"
            value={formData.studentName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            placeholder="e.g., 2500320100118"
            value={formData.rollNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="contactEmail">Contact Email</label>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            placeholder="student@college.edu"
            value={formData.contactEmail}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Report"}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
