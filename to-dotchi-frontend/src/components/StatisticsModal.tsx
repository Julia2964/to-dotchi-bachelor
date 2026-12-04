import React, { useEffect, useState } from 'react';
import {
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonModal,
    IonTitle,
    IonToolbar
} from '@ionic/react';
import { Todo, DoneTodo } from '../models/types';
import { fetchDoneTodosFromAPI, fetchTodosFromAPI } from '../api/todoService';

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
const StatisticsModal: React.FC<StatisticsModalProps> = ({ isOpen, onClose }) => {
    const [doneTodos, setDoneTodos] = useState<DoneTodo[]>([]);
    const [openTodos, setOpenTodos] = useState<Todo[]>([]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }
        const loadStatistics = async () => {
            const done = await fetchDoneTodosFromAPI();
            if (done) {
                setDoneTodos(done);
            }
            const open = await fetchTodosFromAPI();
            if (open) {
                setOpenTodos(open);
            }
        };
        loadStatistics();
    }, [isOpen]);

    const totalCoins = doneTodos.reduce((sum, todo) => sum + todo.workload, 0);

    const categoryCounts: { category: string; count: number }[] = [];
    doneTodos.forEach(todo => {
        const category = todo.category ?? 'unknown';
        const existing = categoryCounts.find(entry => entry.category === category);
        if (existing) {
            existing.count += 1;
        } else {
            categoryCounts.push({ category: category, count: 1 });
        }
    });

    const maxCount = categoryCounts.reduce((max, entry) => Math.max(max, entry.count), 1);

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose} className="statistics-modal">
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Statistics</IonTitle>
                    <IonButtons slot="end">
                        <IonButton onClick={onClose}>Close</IonButton>
                    </IonButtons>
                </IonToolbar>
            </IonHeader>
            <IonContent>
                <div className="statistics-container">
                    <div className="statistics-summary">
                        <div className="statistics-card">
                            <span className="statistics-value">{totalCoins}</span>
                            <span className="statistics-label">Total coins earned</span>
                        </div>
                        <div className="statistics-card">
                            <span className="statistics-value">{openTodos.length}</span>
                            <span className="statistics-label">Open to-dos</span>
                        </div>
                        <div className="statistics-card">
                            <span className="statistics-value">{doneTodos.length}</span>
                            <span className="statistics-label">Completed to-dos</span>
                        </div>
                    </div>

                    <div className="statistics-section">
                        <h2>Completed to-dos per category</h2>
                        {categoryCounts.length === 0 ? (
                            <p className="statistics-empty">No completed to-dos yet.</p>
                        ) : (
                            <div className="bar-chart">
                                {categoryCounts.map(entry => (
                                    <div className="bar-row" key={entry.category}>
                                        <span className="bar-label">{entry.category}</span>
                                        <div className="bar-track">
                                            <div
                                                className="bar-fill"
                                                style={{ width: `${(entry.count / maxCount) * 100}%` }}
                                            />
                                        </div>
                                        <span className="bar-count">{entry.count}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </IonContent>
        </IonModal>
    );
};

export default StatisticsModal;
