import './TaskList.css';

export default function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return <p className="task-empty">No tasks to display.</p>;
  }
  const openTasks = [];
  const inProgressTasks = [];
  const completedTasks = [];

  for (const task of tasks) {
    switch (task.status) {
      case 'Open':
        openTasks.push(task);
        break;
      case 'In progress':
        inProgressTasks.push(task);
        break;
      case 'Completed':
        completedTasks.push(task);
        break;
      default:
        break;
    }
  }

  return (
    <div className="task-groups">
      <TaskGroup title="Open" tasks={openTasks} />
      <TaskGroup title="In progress" tasks={inProgressTasks} />
      <TaskGroup title="Completed" tasks={completedTasks} />
    </div>
  );
}

function TaskGroup({ title, tasks }) {
  return (
    <section className="task-group" aria-label={`${title} tasks`}>
      <div className="task-group-heading">
        <h3>{title}</h3>
        <span className="task-count">{tasks.length}</span>
      </div>
      {tasks.length > 0 ? (
        <ol>
          {tasks.map((task) => (
            <li className="task-item" key={task.id}>
              <span className="task-item-title">{task.title}</span>
              <span
                className={`task-status task-status--${task.status
                  .toLowerCase()
                  .replace(' ', '-')}`}
              >
                {task.status}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="task-group-empty">No {title.toLowerCase()} tasks.</p>
      )}
    </section>
  );
}
