import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../redux/store";
import { deleteTask, updateTask } from "../../redux/slices/taskslice";
import type { Task } from "../../types/editingTypes";

const Tasks = () => {
  const tasks = useSelector((state: RootState) => state.tasks.tasks);
  const dispatch = useDispatch();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const handleDelete = (id: string) => {
    dispatch(deleteTask(id));
  };

  const handleEdit = (task: Task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const handleSaveEdit = (id: string) => {
    if (editTitle && editDescription) {
      dispatch(updateTask({
        id,
        title: editTitle,
        description: editDescription,
      }));
      setEditingId(null);
      setEditTitle("");
      setEditDescription("");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  };

  return (
    <div className="tasks-container">
      <h2 className="tasks-title">Lista de Tareas</h2>
      {tasks.length === 0 ? (
        <p className="no-tasks">No hay tareas agregadas</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id} className="task-item">
            {editingId === task.id ? (
              <div>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="edit-input"
                />
                <input
                  type="text"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="edit-input"
                />
                <div className="edit-buttons">
                  <button className="save-button" onClick={() => handleSaveEdit(task.id)}>Guardar</button>
                  <button className="cancel-button" onClick={handleCancelEdit}>Cancelar</button>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="task-title">{task.title}</h3>
                <p className="task-description">{task.description}</p>
                <div className="task-buttons">
                  <button className="edit-button" onClick={() => handleEdit(task)}>Editar</button>
                  <button className="delete-button" onClick={() => handleDelete(task.id)}>Eliminar</button>
                </div>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};
export default Tasks;