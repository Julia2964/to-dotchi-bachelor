import React from 'react';
import {IonCheckbox, IonItem, IonList} from '@ionic/react';
import { Todo } from '../models/types';

interface TodoListProps {
    todos: Todo[];
    handleDone: (id: number) => void;
    onAddClick: () => void;
}


// Parses 'YYYY-MM-DD' strings as local dates to avoid timezone shifts
// (new Date('YYYY-MM-DD') would be parsed as UTC midnight).
const parseDueDate = (dateString: string): Date => {
    const match = dateString.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (match) {
        return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    }
    return new Date(dateString);
};

const isOverdue = (todo: Todo): boolean => {
    if (!todo.dueDate) {
        return false;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return parseDueDate(todo.dueDate).getTime() < today.getTime();
};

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
                <IonItem key={todo.id} className={isOverdue(todo) ? 'overdue' : undefined}>
                    <IonCheckbox
                        justify="space-between"
                        checked={todo.isDone}
                        onIonChange={() => handleDone(todo.id)}
                    >
                        <div>
                            <strong>{todo.title}</strong><br/>
                            {todo.dueDate && (
                                <small>
                                    {isOverdue(todo) ? 'Overdue: ' : 'Due: '}
                                    {parseDueDate(todo.dueDate).toLocaleDateString()}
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
