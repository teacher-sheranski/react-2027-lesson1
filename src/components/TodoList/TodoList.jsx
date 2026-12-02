import TodoItem from '../TodoItem/TodoItem';

// פונקציה שמייצגת קומפוננטה - מתחילה באות גדולה
// PascalCase מקובל ב
function TodoList() {
    const todos = [
        { id: 1, title: 'ללכת לישון', time: new Date(2026, 11, 2, 11), completed: false },
        { id: 2, title: 'לקום מוקדם', time: new Date(2026, 11, 3, 7), completed: true },
        { id: 3, title: 'לעשות ספורט', time: new Date(2026, 11, 3, 8), completed: true },
        { id: 4, title: 'לאכול ארוחת בוקר', time: new Date(2026, 11, 3, 9), completed: false },
        { id: 5, title: 'לסדר את השולחן', time: new Date(2026, 11, 3, 10), completed: false },
        { id: 6, title: 'ללמוד JavaScript', time: new Date(2026, 11, 3, 12), completed: true },
        { id: 7, title: 'לאכול ארוחת צהריים', time: new Date(2026, 11, 3, 13), completed: false },
        { id: 8, title: 'לקרוא ספר', time: new Date(2026, 11, 3, 16), completed: false },
        { id: 9, title: 'להכין ארוחת ערב', time: new Date(2026, 11, 3, 19), completed: false },
        { id: 10, title: 'לתכנן את יום המחרת', time: new Date(2026, 11, 3, 21), completed: false }
    ];

    // const arr = [<h2>1</h2>, 2, 3, 'hello']

    // html in js - JSX מחזירה
    return (
        <div className='todo-list'>
            <h1>רשימת משימות</h1>
            {/* {todos[0].title} */}
            {/* {arr} */}

            {/* מערך של תגיות שנוצר ממערך האוביקטים */}
            {todos.map(item => <TodoItem key={item.id} todo={item} color='red' />)}

            <h2>המשימה הכי דחופה</h2>
            <TodoItem todo={todos[0]} />
        </div>
    )
}

export default TodoList