export default function Toast({ show, msg }) {
  return (
    <div className={`toast${show ? ' show' : ''}`} role="alert" aria-live="polite">
      <span className="toast-check">&#10003;</span>
      <span>{msg}</span>
    </div>
  );
}
