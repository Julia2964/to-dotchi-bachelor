import React from 'react';
import {IonCheckbox, IonItem, IonList} from '@ionic/react';
import { Todo } from '../models/types';

interface TodoListProps {
    todos: Todo[];
    handleDone: (id: number) => void;
    onAddClick: () => void;
}


const TodoList: React.FC<TodoListProps> = ({ todos, handleDone, onAddClick}) => {
    /**
     * Returns the start of the day (midnight) for the given date,
     * so due dates can be compared per calendar day.
     */
    const startOfDay = (date: Date): Date =>
        new Date(date.getFullYear(), date.getMonth(), date.getDate());

    /**
     * A to-do is overdue if its due date is before today.
     * To-dos due today are not overdue.
     */
    const isOverdue = (todo: Todo): boolean => {
        if (!todo.dueDate) return false;
        return startOfDay(new Date(todo.dueDate)) < startOfDay(new Date());
    };

    /**
     * Sorts to-dos by due date ascending (earliest first).
     * To-dos without a due date are placed at the end.
     */
    const sortedTodos = [...todos].sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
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
                <IonItem key={todo.id} className={isOverdue(todo) ? 'overdue' : ''}>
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
                                    {isOverdue(todo) && <span className="overdue-label"> – Overdue</span>}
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
