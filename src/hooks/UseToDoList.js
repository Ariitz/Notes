import { useState } from 'react'

export default function UseToDoList() {
    const [task, setTask] = useState([])
    const [newTask, setNewTask] = useState('')
    const addTask = () => {
        if (newTask.trim() === '') return
        setTask([...task, { id: Date.now(), text: newTask, completed: false }])
        setNewTask('')
    }
    const deleteTask = (id) => {
        setTask(task.filter(task => task.id !== id))
    }
    const toggleTask = (id) => {
        setTask(task.map(task => task.id === id ? { ...task, completed: !task.completed } : task))
    }
    return { task, setTask, newTask, setNewTask, addTask, deleteTask, toggleTask }
}
