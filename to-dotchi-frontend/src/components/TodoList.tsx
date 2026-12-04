import React from 'react';
import {IonCheckbox, IonItem, IonList} from '@ionic/react';
import { Todo } from '../models/types';

/**
 * Parses a due date string ("YYYY-MM-DD" or ISO date-time) into a local Date.
 */
const parseDueDate = (dueDate: string): Date => {
    const [year, month, day] = dueDate.substring(0, 10).split('-').map(Number);
    return new Date(year, month - 1, day);
};

/**
 * A to-do is overdue if its due date is before today (due today is not overdue).
 */
const isOverdue = (dueDate?: string): boolean => {
    if (!dueDate) {
        return false;
    }
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return parseDueDate(dueDate) < startOfToday;
};

interface TodoListProps {
    todos: Todo[];
    handleDone: (id: number) => void;
    onAddClick: () => void;
}


const TodoList: React.FC<TodoListProps> = ({ todos, handleDone, onAddClick}) => {
    const sortedTodos = [...todos].sort((a, b) => {
        if (!a.dueDate) {
            return 1;
        }
        if (!b.dueDate) {
            return -1;
        }
        return parseDueDate(a.dueDate).getTime() - parseDueDate(b.dueDate).getTime();
    });

    return (
        <div className="todo-side">
            <div className="todo-header">
                <h2 className="todo-title">MY TO-DOS:</h2>
                    <button
                        className="addButton"
                        onClick={onAddClick}
                    >New To-Do</button>
            </div>
            <IonList className="todo-list">
            {sortedTodos.map((todo) => (
                <IonItem key={todo.id} className={isOverdue(todo.dueDate) ? 'overdue' : undefined}>
                    <IonCheckbox
                        justify="space-between"
                        checked={todo.isDone}
                        onIonChange={() => handleDone(todo.id)}
                    >
                        <div>
                            <strong>{todo.title}</strong><br/>
                            {todo.dueDate && (
                                <small>
                                    Due: {new Date(todo.dueDate).toLocaleDateString()}
                                    {isOverdue(todo.dueDate) && (
                                        <span className="overdue-label">Overdue</span>
                                    )}
                                </small>
                            )}<br/>
                            <small>Category: {todo.category}  </small>
                            <span className="coin-display" style={{verticalAlign: 'middle'}}>
                                <img src="/icons/coin.png" alt="Coin" className="coin-icon-todo"/>
                                <span className="coin-amount-todo">
                                    {todo.workload === 1 ? 1 : todo.workload === 2 ? 2 : 3}
                                </span>
                            </span>
                        </div>
                    </IonCheckbox>
                </IonItem>
            ))}
            </IonList>
        </div>
    );
};

export default TodoList;
