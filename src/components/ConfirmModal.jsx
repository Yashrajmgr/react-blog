// src/components/ConfirmModal.jsx
export default function ConfirmModal({
    open,
    title = "Confirm Action",
    message,
    onConfirm,
    onCancel,
}) {
    if (!open) return null;

    return (
        <div className="modal-backdrop">
            <div className="modal-card">
                <h3>{title}</h3>
                <p>{message}</p>

                <div className="modal-actions">
                    <button className="secondary-btn" onClick={onCancel}>
                        Cancel
                    </button>
                    <button className="danger-btn" onClick={onConfirm}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
