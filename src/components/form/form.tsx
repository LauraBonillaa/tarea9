import { useState } from "react";
import { useDispatch } from "react-redux";
import { saveTasks } from "../../redux/slices/taskslice";

const Form = () => { 
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && description) {
      const newTask = {
        id: Date.now().toString(),
        title: title,
        description: description,
      };
      dispatch(saveTasks(newTask));
      setTitle("");
      setDescription("");
    }
  };

  return (
    <div>
     <form onSubmit={handleSubmit}>
        <input 
          id="input1" 
          type="text" 
          placeholder="Task name" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input 
          id="input2" 
          type="text" 
          placeholder="Description" 
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
     </form>
    
    </div>
  )


}

export default Form