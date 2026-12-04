import React, { useEffect, useState } from 'react';
import { IonModal, IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/react';
import { fetchTodosFromAPI, fetchDoneTodosFromAPI } from '../api/todoService';
import { DoneTodo, Todo } from '../models/types';

interface StatisticsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

/** To-do categories of the backend (Todo.Category), shown in this order. */
const CATEGORIES = ['studying', 'sport', 'household', 'other_stuff'];

interface Statistics {
    doneByCategory: Record<string, number>;
    coins: number;
    open: number;
    done: number;
}

/**
 * Calculates the statistics from the data returned by the API (no filtering).
 * Coins earned = sum of the workload of all completed to-dos.
 */
const calculateStatistics = (openTodos: Todo[], doneTodos: DoneTodo[]): Statistics => {
    const doneByCategory: Record<string, number> = {};
    CATEGORIES.forEach((category) => {
        doneByCategory[category] = 0;
    });
    doneTodos.forEach((todo) => {
        doneByCategory[todo.category] = (doneByCategory[todo.category] ?? 0) + 1;
    });

    return {
        doneByCategory,
        coins: doneTodos.reduce((sum, todo) => sum + (todo.workload ?? 0), 0),
        open: openTodos.length,
        done: doneTodos.length,
    };
};

const StatisticsModal: React.FC<StatisticsModalProps> = ({ isOpen, onClose }) => {
    const [statistics, setStatistics] = useState<Statistics | null>(null);

    // load the data every time the modal is opened
    useEffect(() => {
        if (!isOpen) return;
        const load = async () => {
            const [openTodos, doneTodos] = await Promise.all([
                fetchTodosFromAPI(),
                fetchDoneTodosFromAPI(),
            ]);
            setStatistics(calculateStatistics(openTodos ?? [], doneTodos ?? []));
        };
        load();
    }, [isOpen]);

    const maxCount = statistics ? Math.max(1, ...Object.values(statistics.doneByCategory)) : 1;

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose} className="statistics-modal">
            <IonHeader>
                <IonToolbar className="modal-toolbar">
                    <IonTitle className="modal-title">Statistics</IonTitle>
                    <IonButton slot="end" fill="clear" aria-label="Close statistics" onClick={onClose}>
                        ❌
                    </IonButton>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding compact-content">
                {!statistics ? (
                    <p>Loading…</p>
                ) : (
                    <>
                        <h3 className="statistics-heading">Completed to-dos per category</h3>
                        <div className="statistics-chart">
                            {Object.entries(statistics.doneByCategory).map(([category, count]) => (
                                <div className="statistics-row" key={category}>
                                    <span className="statistics-label">{category}</span>
                                    <div className="statistics-bar-track">
                                        <div
                                            className="statistics-bar"
                                            style={{ width: `${(count / maxCount) * 100}%` }}
                                        />
                                    </div>
                                    <span className="statistics-count">{count}</span>
                                </div>
                            ))}
                        </div>

                        <div className="statistics-summary">
                            <p>Coins earned: <strong>{statistics.coins}</strong></p>
                            <p>Open to-dos: <strong>{statistics.open}</strong></p>
                            <p>Completed to-dos: <strong>{statistics.done}</strong></p>
                        </div>
                    </>
                )}
            </IonContent>
        </IonModal>
    );
};

export default StatisticsModal;
