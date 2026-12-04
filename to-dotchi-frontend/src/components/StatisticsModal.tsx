import React, { useEffect, useState } from 'react';
import { IonButton, IonContent, IonHeader, IonModal, IonSpinner, IonTitle, IonToolbar } from '@ionic/react';
import { DoneTodo, Todo } from '../models/types';
import { fetchDoneTodosFromAPI } from '../api/todoService';

interface StatisticsModalProps {
    isOpen: boolean;
    onClose: () => void;
    openTodos: Todo[];
}

/**
 * Modal that shows statistics about the user's to-dos:
 * - bar chart with the number of completed to-dos per category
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
                .catch((error) => console.error('Error loading done todos:', error))
                .finally(() => setLoading(false));
        }
    }, [isOpen]);

    // Number of completed to-dos per category, exactly as returned by the API
    const countsByCategory: Record<string, number> = {};
    doneTodos.forEach((todo) => {
        countsByCategory[todo.category] = (countsByCategory[todo.category] ?? 0) + 1;
    });

    // Total coins earned = sum of the workload of all completed to-dos
    const totalCoins = doneTodos.reduce((sum, todo) => sum + todo.workload, 0);
    const maxCount = Math.max(1, ...Object.values(countsByCategory));

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose} className="stats-modal">
            <IonHeader>
                <IonToolbar className="modal-toolbar">
                    <IonTitle className="modal-title">Statistics</IonTitle>
                    <IonButton slot="end" fill="clear" onClick={onClose}>
                        ❌
                    </IonButton>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding compact-content">
                {loading ? (
                    <IonSpinner name="dots" />
                ) : (
                    <>
                        <div className="stats-section">
                            <h3 className="stats-heading">Completed to-dos per category</h3>
                            {Object.keys(countsByCategory).length === 0 ? (
                                <p className="stats-text">No completed to-dos yet.</p>
                            ) : (
                                <div className="stats-chart">
                                    {Object.entries(countsByCategory).map(([category, count]) => (
                                        <div key={category} className="stats-chart-row">
                                            <span className="stats-chart-label">{category}</span>
                                            <div className="stats-chart-track">
                                                <div
                                                    className="stats-chart-bar"
                                                    style={{ width: `${(count / maxCount) * 100}%` }}
                                                />
                                            </div>
                                            <span className="stats-chart-value">{count}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="stats-section">
                            <h3 className="stats-heading">Coins earned</h3>
                            <p className="stats-text">
                                Total coins earned: <strong>{totalCoins}</strong>
                            </p>
                        </div>

                        <div className="stats-section">
                            <h3 className="stats-heading">Open vs completed</h3>
                            <p className="stats-text">
                                Open to-dos: <strong>{openTodos.length}</strong>
                                <br />
                                Completed to-dos: <strong>{doneTodos.length}</strong>
                            </p>
                        </div>
                    </>
                )}
            </IonContent>
        </IonModal>
    );
};

export default StatisticsModal;
