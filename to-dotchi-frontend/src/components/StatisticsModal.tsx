import React, { useEffect, useState } from 'react';
import {IonButton, IonContent, IonHeader, IonModal, IonTitle, IonToolbar} from '@ionic/react';
import { DoneTodo, Todo } from '../models/types';
import { fetchDoneTodosFromAPI } from '../api/todoService';

interface StatisticsModalProps {
    isOpen: boolean;
    onClose: () => void;
    openTodos: Todo[];
}

/**
 * Modal showing to-do statistics for the logged-in user:
 * - bar chart (pure CSS) with the number of completed to-dos per category
 * - total coins earned (sum of the workload of all completed to-dos)
 * - number of open to-dos compared to completed to-dos
 */
const StatisticsModal: React.FC<StatisticsModalProps> = ({ isOpen, onClose, openTodos }) => {
    const [doneTodos, setDoneTodos] = useState<DoneTodo[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setLoading(true);
            fetchDoneTodosFromAPI()
                .then((data) => {
                    if (data) {
                        setDoneTodos(data);
                    }
                })
                .catch((error) => console.error(error))
                .finally(() => setLoading(false));
        }
    }, [isOpen]);

    // number of completed to-dos per category
    const countsByCategory: Record<string, number> = {};
    doneTodos.forEach((todo) => {
        countsByCategory[todo.category] = (countsByCategory[todo.category] ?? 0) + 1;
    });
    const categories = Object.keys(countsByCategory);
    const maxCount = Math.max(1, ...categories.map((category) => countsByCategory[category]));

    // total coins earned = sum of the workload of all completed to-dos
    const totalCoins = doneTodos.reduce((sum, todo) => sum + todo.workload, 0);
    const doneCount = doneTodos.length;
    const openCount = openTodos.length;

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose} className="stats-modal">
            <IonHeader>
                <IonToolbar className="modal-toolbar">
                    <IonTitle className="modal-title">Statistics</IonTitle>
                    <IonButton slot="end" fill="clear" onClick={onClose} aria-label="Close statistics">
                        ❌
                    </IonButton>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding compact-content">
                <div className="stats-section">
                    <h3 className="stats-heading">Completed To-Do's per category</h3>
                    {loading ? (
                        <p className="stats-text">Loading...</p>
                    ) : categories.length === 0 ? (
                        <p className="stats-text">No done To-Do's yet.</p>
                    ) : (
                        <div className="stats-chart">
                            {categories.map((category) => (
                                <div key={category} className="stats-chart-row">
                                    <span className="stats-chart-label">{category}</span>
                                    <div className="stats-chart-track">
                                        <div
                                            className="stats-chart-bar"
                                            style={{width: `${(countsByCategory[category] / maxCount) * 100}%`}}
                                        />
                                    </div>
                                    <span className="stats-chart-value">{countsByCategory[category]}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="stats-section">
                    <h3 className="stats-heading">Coins earned</h3>
                    <p className="stats-text">🪙 {totalCoins} coins earned in total</p>
                </div>

                <div className="stats-section">
                    <h3 className="stats-heading">Open vs. done</h3>
                    <p className="stats-text">{openCount} open / {doneCount} done</p>
                </div>
            </IonContent>
        </IonModal>
    );
};

export default StatisticsModal;
