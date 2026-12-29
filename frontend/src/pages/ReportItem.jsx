import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import { createItem } from "../services/item.service";

function ReportItem() {
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleCreateItem = async (payload) => {
    setSubmitting(true);
    try {
      const created = await createItem(payload);
      navigate(`/items/${created._id}`, {
        state: { message: "Report submitted successfully." },
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page page-narrow">
      <div className="page-header">
        <div>
          <h1>Report an Item</h1>
          <p className="page-subtitle">
            Fill in as many details as you can so the owner or finder can recognize the item quickly.
          </p>
        </div>
      </div>

      <ItemForm onSubmit={handleCreateItem} submitting={submitting} />
    </section>
  );
}

export default ReportItem;
