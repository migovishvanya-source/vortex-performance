import './Modal.css';

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="vp-modal-backdrop" onClick={onClose}>
      <div className="vp-modal" onClick={(e) => e.stopPropagation()}>
        <div className="vp-modal__header">
          <h2 className="vp-modal__title">{title}</h2>
          <button className="vp-modal__close" onClick={onClose} aria-label="Закрити">
            ✕
          </button>
        </div>
        <div className="vp-modal__body">{children}</div>
      </div>
    </div>
  );
};