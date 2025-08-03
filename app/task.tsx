'use client';
import type { Task } from "@/app/types";

import { useState } from "react";

export default function Task(props: Task) {
    const [task, setTask] = useState({ title: props.title, isChecked: props.isChecked });

    const handleChecked = () => {
        const updatedTask = { title: task.title, isChecked: !task.isChecked }
        setTask(updatedTask);
        console.log(updatedTask);
    }
    return <>
        <div className="flex gap-3">
            <input type="checkbox" checked={task.isChecked} onChange={handleChecked} />
            <h1 className="text-2xl">{task.title}</h1>
        </div><hr className="border-1 border-white" />
    </>
}
















