'use client';
import Task from "@/app/task";
import { useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([{ title: "Test 1", isChecked: false }, { title: "WSL 2", isChecked: false }, { title: "Task 3", isChecked: false }, { title: "Task 4", isChecked: false }, { title: "Task 5", isChecked: false }, { title: "Task 6", isChecked: false }])

  const taskComponents = tasks.map(task => <Task key={task.title} title={task.title} isChecked={task.isChecked} />)
  return (
    <>
      {taskComponents}
    </>
  );
}
