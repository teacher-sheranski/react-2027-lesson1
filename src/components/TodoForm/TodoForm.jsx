import { useState } from "react";

export default function TodoForm({ onOK }) {
    // onOK = addNewTodo(פריט חדש להוספה)

    const [newTodo, setNewTodo] = useState({
        title: '',
        time: new Date('2026-02-01 10:50')
    });

    const changeInput = (ev) => {
        const inp = ev.target;

        // 1. העתקה
        const copy = { ...newTodo };

        // 2. עדכון העותק
        // copy.title = ev.target.value;
        // copy['title'] = ev.target.value;
        copy[inp.name] = inp.value;

        // 3. עדכון סטייט עם סט
        setNewTodo(copy);
    };

    const ok = () => {
        // הפעלת הפונקציה מהאבא - הוספת משימה
        onOK(newTodo); // addNewTodo(newTodo)

        // איפוס האינפוטים בבן/טופס
        setNewTodo({
            title: '',
            time: new Date('2026-02-01 10:50')
        });
    };

    return (
        <div className="form">
            <h2>הוספת מוצר</h2>
            <div>
                <label htmlFor="title">כותרת: </label>
                <input type="text" name="title" id="title" value={newTodo.title} onChange={changeInput} />
            </div>
            <div>
                <label htmlFor="time">זמן: </label>
                <input type="datetime-local" name="time" id="time" value={newTodo.time} onChange={changeInput} />
            </div>
            <button onClick={ok}>הוסף</button>
        </div>
    )
}
