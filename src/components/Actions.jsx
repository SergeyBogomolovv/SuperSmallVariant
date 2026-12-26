export default function Actions({ onEdit, onDelete }) {
  function remove() {
    const confirmed = confirm("Удалить?");
    if (confirmed) {
      onDelete();
    }
  }

  return (
    <div className="d-flex gap-2 mt-auto">
      <button className="btn btn-sm btn-outline-secondary" onClick={onEdit}>
        Изменить
      </button>
      <button className="btn btn-sm btn-outline-danger" onClick={remove}>
        Удалить
      </button>
    </div>
  );
}
