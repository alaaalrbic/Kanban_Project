"use client";

import React, { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";

interface AddCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string, details: string) => void;
  columnTitle: string;
}

export default function AddCardModal({
  isOpen,
  onClose,
  onSubmit,
  columnTitle,
}: AddCardModalProps) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const titleInputRef = useRef<HTMLInputElement>(null);

  // Auto-focus title input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTitle("");
      setDetails("");
      setTimeout(() => {
        titleInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Handle Escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit(title.trim(), details.trim());
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      data-testid="modal-overlay"
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3>Add Card to {columnTitle}</h3>
          <button
            onClick={onClose}
            className="column-action-btn"
            aria-label="Close modal"
            data-testid="close-modal-btn"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} data-testid="add-card-form">
          <div className="modal-form-group">
            <label htmlFor="card-title" className="modal-label">
              Title *
            </label>
            <input
              ref={titleInputRef}
              type="text"
              id="card-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Write integration tests"
              className="modal-input"
              required
              data-testid="new-card-title-input"
            />
          </div>

          <div className="modal-form-group">
            <label htmlFor="card-details" className="modal-label">
              Details
            </label>
            <textarea
              id="card-details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Provide a description of the task..."
              className="modal-input modal-textarea"
              data-testid="new-card-details-input"
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
              data-testid="cancel-add-card-btn"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="btn btn-primary"
              data-testid="submit-add-card-btn"
            >
              Add Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
