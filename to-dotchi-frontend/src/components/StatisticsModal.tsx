import {IonButton, IonContent, IonHeader, IonModal, IonTitle, IonToolbar} from '@ionic/react';
import React, {useEffect, useState} from 'react';
import {fetchDoneTodosFromAPI, fetchTodosFromAPI} from '../api/todoService';
import {DoneTodo} from '../models/types';
import './stylesheets/StatisticsModal.css';

interface StatisticsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

/**
 * Modal that shows to-do statistics for the logged-in user:
 * - a bar chart with the number of completed to-dos per category
 * - the total coins earned (sum of the workload of all completed to-dos)
 * - the number of open to-dos compared to completed to-dos
 */
const StatisticsModal: React.FC<StatisticsModalProps> = ({isOpen, onClose}) => {
    const [doneTodos, setDoneTodos] = useState<DoneTodo[]>([]);
    const [openCount, setOpenCount] = useState(0);

    useEffect(() => {
        if (!isOpen) {
            return;
        }
        const loadStatistics = async () => {
            const openTodos = await fetchTodosFromAPI();
            if (openTodos) {
                setOpenCount(openTodos.length);
            }
            const done = await fetchDoneTodosFromAPI();
            if (done) {
                setDoneTodos(done);
            }
        };
        loadStatistics();
    }, [isOpen]);

    const completedCount = doneTodos.length;
    const totalCoins = doneTodos.reduce((sum, todo) => sum + (todo.workload ?? 0), 0);

    const countsByCategory: Record<string, number> = {};
    doneTodos.forEach(todo => {
        const category = todo.category ?? 'unknown';
        countsByCategory[category] = (countsByCategory[category] ?? 0) + 1;
    });
    const categoryEntries = Object.entries(countsByCategory);
    const maxCount = Math.max(1, ...categoryEntries.map(([, count]) => count));

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose}>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Statistics</IonTitle>
                    <IonButton slot="end" fill="clear" aria-label="Close statistics" onClick={onClose}>
                        ✕
                    </IonButton>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <div className="statistics-container">
                    <section className="statistics-section">
                        <h2>Completed to-dos per category</h2>
                        <div className="statistics-chart">
                            {categoryEntries.map(([category, count]) => (
                                <div key={category} className="statistics-chart-row">
                                    <span className="statistics-chart-label">{category}</span>
                                    <div className="statistics-chart-bar-track">
                                        <div className="statistics-chart-bar"
                                             style={{width: `${(count / maxCount) * 100}%`}}/>
                                    </div>
                                    <span className="statistics-chart-value">{count}</span>
                                </div>
                            ))}
                            {categoryEntries.length === 0 && (
                                <p className="statistics-empty">No completed to-dos yet.</p>
                            )}
                        </div>
                    </section>

                    <section className="statistics-section">
                        <h2>Total coins earned</h2>
                        <p className="statistics-value">{totalCoins} coins</p>
                    </section>

                    <section className="statistics-section">
                        <h2>Open vs completed to-dos</h2>
                        <p className="statistics-value">{openCount} open / {completedCount} completed</p>
                    </section>
                </div>
            </IonContent>
        </IonModal>
    );
};

export default StatisticsModal;
