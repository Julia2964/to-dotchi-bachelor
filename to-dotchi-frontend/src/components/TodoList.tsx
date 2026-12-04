import React from 'react';
import {IonCheckbox, IonItem, IonList} from '@ionic/react';
import { Todo } from '../models/types';

interface TodoListProps {
    todos: Todo[];
    handleDone: (id: number) => void;
    onAddClick: () => void;
}


const isOverdue = (todo: Todo): boolean => {
    if (!todo.dueDate) {
        return false;
    }
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(todo.dueDate);
    const due = match
        ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
        : new Date(todo.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return due.getTime() < today.getTime();
};

const TodoList: React.FC<TodoListProps> = ({ todos, handleDone, onAddClick}) => {
    const sortedTodos = [...todos].sort((a, b) => {
        if (!a.dueDate && !b.dueDate) {
            return 0;
        }
        if (!a.dueDate) {
            return 1;
        }
        if (!b.dueDate) {
            return -1;
        }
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
                                </small>
                            )}
                            {isOverdue(todo) && (
                                <small className="overdue-label">Overdue</small>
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
