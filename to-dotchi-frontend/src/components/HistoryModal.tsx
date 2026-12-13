import React, { useEffect, useState } from 'react';
import {IonModal, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonButton, IonText} from '@ionic/react';
import { DoneTodo } from '../models/types';
import { env } from '../env';

interface HistoryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose }) => {
    const [doneTodos, setDoneTodos] = useState<DoneTodo[]>([]);
    const [, setLoading] = useState(false);
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (isOpen) {
            fetchDoneTodos();
        }
    }, [isOpen]);

    const fetchDoneTodos = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${env.VITE_API_BASE_URL}/api/todos/done`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
            const data = await response.json();
            setDoneTodos(data);
        } catch (error) {
            console.error('Error loading Todos:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose} className="compact-modal">
            <IonHeader>
                <IonToolbar className="modal-toolbar">
                    <IonTitle className="modal-title">History</IonTitle>
                    <IonButton slot="end" fill="clear" onClick={onClose}>
                        ❌
                    </IonButton>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding compact-content">
                {doneTodos.length === 0 ? (
                    <IonText className="ion-margin-top">
                        <p>No done To-Do's.</p>
                    </IonText>
                ) : (
                    <IonList className="ion-margin-top">
                        {doneTodos.map((todo) => (
                            <IonItem key={todo.id} className="compact-item">
                                <div className="todo-label-row" style={{display: 'flex', justifyContent: "space-between", width: '100%', borderRadius: '10px', padding: '10px', flexDirection: 'column', margin: '11px 0px', background: '#fff0f5'}}>
                                    <span className="title-ToDo" style={{fontWeight: 'bold' }}>{todo.title}</span>
                                    <span className="category" style={{color: 'gray' }}> Category: {todo.category ?? '—'}</span>
                                    <span className="due-date" style={{color: 'gray' }}> Was due on: {todo.dueDate ? new Date(todo.dueDate).toLocaleDateString() : '—'}</span>
                                </div>
                            </IonItem>
                        ))}
                    </IonList>

                )}
            </IonContent>
        </IonModal>
    );
};

export default HistoryModal;
