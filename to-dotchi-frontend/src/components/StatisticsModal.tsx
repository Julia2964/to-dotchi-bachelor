import React, {useEffect, useState} from 'react';
import {IonButton, IonButtons, IonContent, IonHeader, IonModal, IonTitle, IonToolbar} from '@ionic/react';
import {fetchDoneTodosFromAPI, fetchTodosFromAPI} from '../api/todoService';
import {DoneTodo, Todo} from '../models/types';
/*css*/
import './stylesheets/StatisticsModal.css';

interface StatisticsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

/**
 * Modal showing an overview of the user's to-do statistics:
 * - bar chart with the number of completed to-dos per category
 * - total coins earned (sum of the workload of all completed to-dos)
 * - number of open to-dos compared to completed to-dos
 */
const StatisticsModal: React.FC<StatisticsModalProps> = ({isOpen, onClose}) => {
    const [openTodos, setOpenTodos] = useState<Todo[]>([]);
    const [doneTodos, setDoneTodos] = useState<DoneTodo[]>([]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        /**
         * Loads the open and completed to-dos from the API when the modal is opened.
         */
        const loadStatistics = async () => {
            const [open, done] = await Promise.all([fetchTodosFromAPI(), fetchDoneTodosFromAPI()]);
            if (open) {
                setOpenTodos(open);
            }
            if (done) {
                setDoneTodos(done);
            }
        };

        loadStatistics();
    }, [isOpen]);

    // Number of completed to-dos per category, derived from the done to-dos returned by the API.
    const completedPerCategory: { category: string; count: number }[] = Object.entries(
        doneTodos.reduce<Record<string, number>>((counts, todo) => {
            const category = todo.category ?? 'unknown';
            counts[category] = (counts[category] ?? 0) + 1;
            return counts;
        }, {})
    ).map(([category, count]) => ({category, count}));

    const maxCount = completedPerCategory.reduce((max, entry) => Math.max(max, entry.count), 0);

    // Total coins earned: sum of the workload of all completed to-dos.
    const totalCoins = doneTodos.reduce((sum, todo) => sum + (todo.workload ?? 0), 0);

    const openCount = openTodos.length;
    const completedCount = doneTodos.length;

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose}>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Statistics</IonTitle>
                    <IonButtons slot="end">
                        <IonButton onClick={onClose}>Close</IonButton>
                    </IonButtons>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <div className="statistics-container">
                    <section className="statistics-section">
                        <h2>Completed to-dos per category</h2>
                        {completedPerCategory.length === 0 ? (
                            <p className="statistics-empty">No completed to-dos yet.</p>
                        ) : (
                            <div className="statistics-chart" role="img"
                                 aria-label="Bar chart of completed to-dos per category">
                                {completedPerCategory.map(({category, count}) => (
                                    <div className="statistics-chart-row" key={category}>
                                        <span className="statistics-chart-label">{category}</span>
                                        <div className="statistics-chart-bar-track">
                                            <div className="statistics-chart-bar"
                                                 style={{width: `${maxCount > 0 ? (count / maxCount) * 100 : 0}%`}}/>
                                        </div>
                                        <span className="statistics-chart-value">{count}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    <section className="statistics-section">
                        <h2>Total coins earned</h2>
                        <p className="statistics-value">{totalCoins} coins</p>
                    </section>

                    <section className="statistics-section">
                        <h2>Open vs. completed to-dos</h2>
                        <p className="statistics-value">{openCount} open / {completedCount} completed</p>
                    </section>
                </div>
            </IonContent>
        </IonModal>
    );
};

export default StatisticsModal;
