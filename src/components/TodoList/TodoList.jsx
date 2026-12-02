import { useState } from 'react';
import TodoItem from '../TodoItem/TodoItem';
import TodoForm from '../TodoForm/TodoForm';

// פונקציה שמייצגת קומפוננטה - מתחילה באות גדולה
// PascalCase מקובל ב
function TodoList() {
    // מותר להגדיר סטייט רק בתוך קומפוננטה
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

    // פונקצית הוספת משימה
    // חייבת להיות בקומפוננטת רשימה
    // כי רק כאן יש כל המשימות
    const addNewTodo = (newT) => {
        newT.id = crypto.randomUUID();
        newT.time = new Date(newT.time);
        newT.completed = false;

        // הוספה לרשימת המשימות
        setTodos([...todos, newT]);
    };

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

    const removeTodo = (id) => {
        // מחזיר עותק ללא המשימה שרוצים למחוק - filter
        setTodos(todos.filter(t => t.id !== id));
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

            {/* שלחנו לקומפוננטת טופס את פונקציית ההוספה למערך */}
            {/* בדיוק כמו ששולחים כל משתנה - מערך/אוביקט/מחרוזת/פונקציה */}
            {/* onOK - מקובל לקרוא כמו שם של אירוע */}
            <TodoForm onOK={addNewTodo} />

            {/* מערך של תגיות שנוצר ממערך האוביקטים */}
            {todos.map(item => <TodoItem key={item.id} todo={item} color='red' onRemove={removeTodo} />)}

            <h2>המשימה הכי דחופה</h2>
            <TodoItem todo={todos[0]} />
        </div>
    )
}

export default TodoList