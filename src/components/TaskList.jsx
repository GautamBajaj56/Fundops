export default function TaskList({ tasks }) {
    if (tasks.length === 0) {
    return <p>No tasks to display</p>;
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
    <>
      {openTasks.length > 0 ? (
        <ol>
          {openTasks.map((task) => (
            <li key={task.id}>
              Title: {task.title} Status: {task.status}
            </li>
          ))}
        </ol>
      ) : (
        <p>No open tasks to display</p>
      )}

      {inProgressTasks.length > 0 ? (
        <ol>
          {inProgressTasks.map((task) => (
            <li key={task.id}>
              Title: {task.title} Status: {task.status}
            </li>
          ))}
        </ol>
      ) : (
        <p>No in progress tasks to display</p>
      )}

      {completedTasks.length > 0 ? (
        <ol>
          {completedTasks.map((task) => (
            <li key={task.id}>
              Title: {task.title} Status: {task.status}
            </li>
          ))}
        </ol>
      ) : (
        <p>No completed tasks to display</p>
      )}
    </>
  );
}