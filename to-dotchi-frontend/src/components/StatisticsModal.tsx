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
import { fetchDoneTodosFromAPI, fetchTodosFromAPI } from '../api/todoService';
import { DoneTodo, Todo } from '../models/types';
import './stylesheets/StatisticsModal.css';

interface StatisticsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface CategoryCount {
    category: string;
    count: number;
}

/**
 * Modal that shows statistics about the user's to-dos:
 * - a bar chart with the number of completed to-dos per category
 * - the total coins earned (sum of the workload of all completed to-dos)
 * - the number of open to-dos compared to completed to-dos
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

    // Number of completed to-dos per category, taken as returned by the API.
    const countsPerCategory: CategoryCount[] = [];
    doneTodos.forEach(doneTodo => {
        const existing = countsPerCategory.find(entry => entry.category === doneTodo.category);
        if (existing) {
            existing.count += 1;
        } else {
            countsPerCategory.push({ category: doneTodo.category, count: 1 });
        }
    });

    const completedCount = doneTodos.length;
    const openCount = openTodos.length;
    const totalCoins = doneTodos.reduce((sum, doneTodo) => sum + (doneTodo.workload ?? 0), 0);
    const maxCount = Math.max(1, ...countsPerCategory.map(entry => entry.count));

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose}>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Statistics</IonTitle>
                    <IonButtons slot="end">
                        <IonButton aria-label="Close statistics" onClick={onClose}>
                            Close
                        </IonButton>
                    </IonButtons>
                </IonToolbar>
            </IonHeader>
            <IonContent>
                <div className="statistics-container">
                    <div className="statistics-section">
                        <h2>Completed to-dos per category</h2>
                        <div className="statistics-chart">
                            {countsPerCategory.length === 0 && (
                                <p className="statistics-empty">No completed to-dos yet.</p>
                            )}
                            {countsPerCategory.map(entry => (
                                <div className="statistics-chart-row" key={entry.category}>
                                    <span className="statistics-chart-label">{entry.category}</span>
                                    <div className="statistics-chart-bar-track">
                                        <div
                                            className="statistics-chart-bar"
                                            style={{ width: `${(entry.count / maxCount) * 100}%` }}
                                        />
                                    </div>
                                    <span className="statistics-chart-value">{entry.count}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="statistics-section">
                        <h2>Total coins earned</h2>
                        <p className="statistics-value">{totalCoins} coins</p>
                    </div>

                    <div className="statistics-section">
                        <h2>Open vs completed to-dos</h2>
                        <p className="statistics-value">
                            {openCount} open / {completedCount} completed
                        </p>
                    </div>
                </div>
            </IonContent>
        </IonModal>
    );
};

export default StatisticsModal;
