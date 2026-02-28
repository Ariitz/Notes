import UseToDoList from '../hooks/UseToDoList'
import '../index.css'
export default function ToDoList() {
    const { task, setTask, newTask, setNewTask, addTask, deleteTask, toggleTask } = UseToDoList();
    return (
        <div className="max-w-md mx-auto mt-10 p-4 bg-white rounded-lg shadow-md">
            <h1 className="text-2xl font-bold mb-4">To Do List</h1>
            <div className="flex mb-4">
                <input type="text" className="flex-grow p-2 border-gray-300 rounded-l-lg focus:outline-none" placeholder="Nueva tarea" value={newTask} onChange={(e) => setNewTask(e.target.value)} />
                <button className="p-2 cursor-pointer bg-blue-500 text-white rounded-r-lg hover:bg-blue-600" onClick={addTask}>Agregar</button>
            </div>
            <ul className="space-y-2">
                {task.map((task) => (
                    <li key={task.id} className="flex items-center justify-between p-2 border-b border-gray-300">
                        <div className="flex items-center gap-2">
                            <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
                            <span className={`${task.completed ? 'bg-gray-100 line-through' : ''}`}>{task.text}</span>
                        </div> 
                        <button className="p-1 cursor-pointer text-red-500 hover:text-red-700" onClick={() => deleteTask(task.id)}>Eliminar</button>
                    </li>
                ))}
            </ul>  
        </div>
    )
}