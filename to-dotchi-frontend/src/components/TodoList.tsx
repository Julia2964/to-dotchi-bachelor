import React from 'react';
import {IonCheckbox, IonItem, IonList} from '@ionic/react';
import { Todo } from '../models/types';

interface TodoListProps {
    todos: Todo[];
    handleDone: (id: number) => void;
    onAddClick: () => void;
}

/**
 * A to-do overdue if its due date is before today (local date)
 * Today is not overdue
 * @param todo
 */
const isOverdue = (todo:Todo): boolean => {
    if (!todo.dueDate) return false;
    const startOfToday = new Date();
    startOfToday.setHours(0,0,0,0);
    return new Date(todo.dueDate) < startOfToday;
}

/**
 * Sorts by due date ascending (earliest first); to-dos without due date are placed at the end.
 *
 * @param a to-do a
 * @param b to-do b
 */
const byDueDate = (a: Todo, b:Todo): number =>{
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
}


const TodoList: React.FC<TodoListProps> = ({ todos, handleDone, onAddClick}) => {
    //sort a copy, the todos prop must bot be mutated
    const sortedTodos = [...todos].sort(byDueDate);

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
            {sortedTodos.map((todo) => {

                const overdue = isOverdue(todo);
                return (
                    <IonItem key={todo.id} className={overdue ? 'overdue' : undefined}>
                        <IonCheckbox
                            justify="space-between"
                            checked={todo.isDone}
                            onIonChange={() => handleDone(todo.id)}
                        >
                            <div>
                                <strong>{todo.title}</strong>
                                {overdue && <span className="overdue-label">Overdue</span>}
                                <br/>
                                {todo.dueDate && (
                                    <small>
                                        Due: {new Date(todo.dueDate).toLocaleDateString()}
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
                );
            })}
            </IonList>
        </div>
    );
};

export default TodoList;
