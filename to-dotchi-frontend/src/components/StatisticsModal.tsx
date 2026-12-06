import React, { useEffect, useState } from 'react';
import {IonButton, IonContent, IonHeader, IonModal, IonSpinner, IonTitle, IonToolbar} from '@ionic/react';
import { DoneTodo, Todo } from '../models/types';
import { fetchDoneTodosFromAPI, fetchTodosFromAPI } from '../api/todoService';
import './stylesheets/StatisticsModal.css';

interface StatisticsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

/**
 * Modal showing statistics about the user's to-dos:
 * - bar chart with the number of completed to-dos per category
 * - total coins earned (sum of the workload of all completed to-dos)
 * - number of open to-dos compared to completed to-dos
 */
const StatisticsModal: React.FC<StatisticsModalProps> = ({ isOpen, onClose }) => {
    const [doneTodos, setDoneTodos] = useState<DoneTodo[]>([]);
    const [openTodos, setOpenTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const loadStatistics = async () => {
            setLoading(true);
            const done = await fetchDoneTodosFromAPI();
            const open = await fetchTodosFromAPI();
            if (done) {
                setDoneTodos(done);
            }
            if (open) {
                setOpenTodos(open);
            }
            setLoading(false);
        };

        loadStatistics();
    }, [isOpen]);

    // completed to-dos per category, using the categories exactly as returned by the API
    const categoryCounts = Object.entries(
        doneTodos.reduce<Record<string, number>>((counts, todo) => {
            counts[todo.category] = (counts[todo.category] ?? 0) + 1;
            return counts;
        }, {})
    ).sort(([a], [b]) => a.localeCompare(b));

    const totalCoins = doneTodos.reduce((sum, todo) => sum + todo.workload, 0);
    const completedCount = doneTodos.length;
    const openCount = openTodos.length;
    const maxCount = Math.max(1, ...categoryCounts.map(([, count]) => count));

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
                        <section className="stats-section">
                            <h3 className="stats-heading">Completed to-dos per category</h3>
                            {categoryCounts.length === 0 ? (
                                <p className="stats-text">No completed to-dos yet.</p>
                            ) : (
                                <div className="stats-chart">
                                    {categoryCounts.map(([category, count]) => (
                                        <div key={category} className="stats-chart-row">
                                            <span className="stats-chart-label">{category}</span>
                                            <div className="stats-chart-bar-track">
                                                <div
                                                    className="stats-chart-bar"
                                                    style={{width: `${(count / maxCount) * 100}%`}}
                                                />
                                            </div>
                                            <span className="stats-chart-value">{count}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>

                        <section className="stats-section">
                            <h3 className="stats-heading">Coins</h3>
                            <p className="stats-text">Total coins earned: {totalCoins}</p>
                        </section>

                        <section className="stats-section">
                            <h3 className="stats-heading">To-dos</h3>
                            <p className="stats-text">Open to-dos: {openCount}</p>
                            <p className="stats-text">Completed to-dos: {completedCount}</p>
                        </section>
                    </>
                )}
            </IonContent>
        </IonModal>
    );
};

export default StatisticsModal;
