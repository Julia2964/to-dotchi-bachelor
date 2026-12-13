import React from 'react';
import {IonButton, IonCheckbox, IonItem, IonList} from '@ionic/react';
import { Todo } from '../models/types';

interface TodoListProps {
    todos: Todo[];
    handleDone: (id: number) => void;
    onAddClick: () => void;
    onEditClick: (todo: Todo) => void;
    onDeleteClick: (id: number) => void;
}


const TodoList: React.FC<TodoListProps> = ({ todos, handleDone, onAddClick, onEditClick, onDeleteClick}) => {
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
            {todos.map((todo) => (
                <IonItem key={todo.id}>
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
                    {!todo.isDone && (
                        <>
                            <IonButton
                                fill="clear"
                                slot="end"
                                aria-label="Edit to-do"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onEditClick(todo);
                                }}
                            >
                                ✏️
                            </IonButton>
                            <IonButton
                                fill="clear"
                                slot="end"
                                aria-label="Delete to-do"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDeleteClick(todo.id);
                                }}
                            >
                                🗑️
                            </IonButton>
                        </>
                    )}
                </IonItem>
            ))}
            </IonList>
        </div>
    );
};

export default TodoList;
