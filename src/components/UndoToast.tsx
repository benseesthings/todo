type Props = {
  label: string
  onUndo: () => void
  onDismiss: () => void
}

export default function UndoToast({ label, onUndo, onDismiss }: Props) {
  return (
    <div className="toast" role="status">
      <span className="toast-label">{label}</span>
      <button className="toast-undo" onClick={onUndo}>
        Undo
      </button>
      <button className="toast-close" onClick={onDismiss} aria-label="Dismiss">
        ×
      </button>
    </div>
  )
}
