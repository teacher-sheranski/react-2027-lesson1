import { useState } from 'react';
import TodoItem from '../TodoItem/TodoItem';

// פונקציה שמייצגת קומפוננטה - מתחילה באות גדולה
// PascalCase מקובל ב
function TodoList() {
    // todos - פונקצית גט
    // setTodos - פונקציית סט שרק דרכה נעדכן וכך התצוגה תתעדכן אוטומטית
    const [todos, setTodos] = useState([
        { id: 1, title: 'ללכת לישון', time: new Date(2026, 11, 2, 11), completed: false },
        { id: 2, title: 'לקום מוקדם', time: new Date(2026, 11, 3, 7), completed: true },
        { id: 3, title: 'לעשות ספורט', time: new Date(2026, 11, 3, 8), completed: true },
        // { id: 4, title: 'לאכול ארוחת בוקר', time: new Date(2026, 11, 3, 9), completed: false },
        // { id: 5, title: 'לסדר את השולחן', time: new Date(2026, 11, 3, 10), completed: false },
        // { id: 6, title: 'ללמוד JavaScript', time: new Date(2026, 11, 3, 12), completed: true },
        // { id: 7, title: 'לאכול ארוחת צהריים', time: new Date(2026, 11, 3, 13), completed: false },
        // { id: 8, title: 'לקרוא ספר', time: new Date(2026, 11, 3, 16), completed: false },
        // { id: 9, title: 'להכין ארוחת ערב', time: new Date(2026, 11, 3, 19), completed: false },
        // { id: 10, title: 'לתכנן את יום המחרת', time: new Date(2026, 11, 3, 21), completed: false }
    ]);

    // const arr = [<h2>1</h2>, 2, 3, 'hello']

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

    const addNewTodo = () => {
        newTodo.id = crypto.randomUUID();
        newTodo.time = new Date(newTodo.time);
        newTodo.completed = false;

        setTodos([...todos, newTodo]);

        // איפוס האינפוטים
        setNewTodo({
            title: '',
            time: new Date('2026-02-01 10:50')
        });
    }

    const addTodo = () => {
        const newTodo = {
            // id: Date.now(),
            id: crypto.randomUUID(), // מגריל איי-די ייחודי כמחרוזת
            title: 'לתכנן את יום המחרת',
            time: new Date(2026, 11, 3, 21),
            completed: false
        };

        // console.log(newTodo);
        // alert(todos.length);

        // כך מעדכנים סטייט מסוג מערך/אוביקט
        // 1.
        // const copy = todos.slice(); // עותק למערך בכתובת חדשה
        // copy.push(newTodo); // דוחפים למערך החדש
        // setTodos(copy); // נשלח את המערך החדש לפונקצית סט

        // 2.
        setTodos([...todos, newTodo]);
    };

    // html in js - JSX מחזירה
    return (
        <div className='todo-list'>
            <h1>רשימת משימות</h1>
            {/* {todos[0].title} */}
            {/* {arr} */}

            {/* עם סוגריים - מפעיל את הפונקציה מיידית ולא בלחיצה */}
            {/* <button onClick={addTodo()}>add todo</button> */}

            {/* addTodo בלחיצה תפעיל את הפונקציה */}
            {/* <button onClick={addTodo}>add todo</button> */}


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
                <button onClick={addNewTodo}>הוסף</button>
            </div>

            {/* מערך של תגיות שנוצר ממערך האוביקטים */}
            {todos.map(item => <TodoItem key={item.id} todo={item} color='red' />)}

            <h2>המשימה הכי דחופה</h2>
            <TodoItem todo={todos[0]} />
        </div>
    )
}

export default TodoList