
import { useState } from "react";
import "./CancelTaskModal.css";

function CancelTaskModal({ onClose, onConfirm }) {
  const [reason, setReason] = useState("");

  return (
    <div className="cancel-modal-overlay">
      <div className="cancel-modal">

        <div className="cancel-modal-icon">⚠️</div>

        <h4>Cancel this task?</h4>

        <p>
          Are you sure you want to cancel this task?
          This action cannot be undone.
        </p>

        <label htmlFor="cancelReason">
          Reason for cancellation
        </label>

        <select
          id="cancelReason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        >
          <option value="">Select a reason</option>
          <option value="Changed my mind">Changed my mind</option>
          <option value="Task no longer required">Task no longer required</option>
          <option value="Found another helper">Found another helper</option>
          <option value="Other">Other</option>
        </select>

        <div className="cancel-modal-actions">
          <button
            className="cancel-back"
            onClick={onClose}
            type="button"
          >
            Go Back
          </button>

          <button
            className="cancel-confirm"
            onClick={() => onConfirm(reason)}
            disabled={!reason}
            type="button"
          >
            Yes, Cancel Task
          </button>
        </div>

      </div>
    </div>
  );
}

export default CancelTaskModal;
