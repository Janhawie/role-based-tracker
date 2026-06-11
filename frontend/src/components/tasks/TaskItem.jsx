import Badge from "../common/Badge";

const TaskItem = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const isCompleted = task.status === "completed";

  return (
    <div className="task-item">
      <div className="task-item-main">
        <div className="task-item-header">
          <h3>{task.title}</h3>
          <Badge tone={isCompleted ? "success" : "warning"}>{task.status}</Badge>
        </div>

        {task.description && <p className="task-description">{task.description}</p>}

        <p className="task-meta">Created {new Date(task.createdAt).toLocaleString()}</p>
      </div>

      <div className="task-item-actions">
        <button className="btn btn-secondary btn-sm" onClick={() => onToggleStatus(task)}>
          Mark {isCompleted ? "pending" : "completed"}
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
