import {IonModal} from '@ionic/react';
import React, {useEffect, useState} from 'react';
import {fetchDoneTodosFromAPI, fetchTodosFromAPI} from '../api/todoService';
import {DoneTodo, Todo} from '../models/types';
/*css*/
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
 * Modal that shows an overview of the user's to-do statistics:
 * - a bar chart with the number of completed to-dos per category
 * - the total coins earned (sum of the workload of all completed to-dos)
 * - the number of open to-dos compared to the number of completed to-dos
 */
const StatisticsModal: React.FC<StatisticsModalProps> = ({isOpen, onClose}) => {
    const [openTodos, setOpenTodos] = useState<Todo[]>([]);
    const [doneTodos, setDoneTodos] = useState<DoneTodo[]>([]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        /**
         * Loads the open and the completed to-dos of the logged-in user from the API.
         */
        const loadStatistics = async () => {
            const open = await fetchTodosFromAPI();
            if (open) {
                setOpenTodos(open);
            }

            const done = await fetchDoneTodosFromAPI();
            if (done) {
                setDoneTodos(done);
            }
        };

        loadStatistics();
    }, [isOpen]);

    /**
     * Number of completed to-dos per category, derived from the completed to-dos.
     */
    const completedPerCategory: CategoryCount[] = Object.entries(
        doneTodos.reduce<Record<string, number>>((counts, todo) => {
            counts[todo.category] = (counts[todo.category] ?? 0) + 1;
            return counts;
        }, {})
    ).map(([category, count]) => ({category, count}));

    const maxCount = completedPerCategory.reduce((max, entry) => Math.max(max, entry.count), 0);

    /**
     * Total coins earned: sum of the workload of all completed to-dos.
     */
    const totalCoinsEarned = doneTodos.reduce((sum, todo) => sum + todo.workload, 0);

    /**
     * Returns the statistics modal.
     */
    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose} className="statistics-modal">
            <div className="statistics-content">
                <div className="statistics-header">
                    <h2>Statistics</h2>
                    <button className="statistics-close-button" aria-label="Close statistics" onClick={onClose}>
                        ×
                    </button>
                </div>

                <div className="statistics-section">
                    <h3>Completed to-dos per category</h3>
                    {completedPerCategory.length === 0 ? (
                        <p>No completed to-dos yet.</p>
                    ) : (
                        <div className="statistics-chart">
                            {completedPerCategory.map(({category, count}) => (
                                <div key={category} className="statistics-chart-row">
                                    <span className="statistics-chart-label">{category}</span>
                                    <div className="statistics-chart-bar-track">
                                        <div
                                            className="statistics-chart-bar"
                                            style={{width: `${maxCount > 0 ? (count / maxCount) * 100 : 0}%`}}
                                        ></div>
                                    </div>
                                    <span className="statistics-chart-value">{count}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="statistics-section">
                    <h3>Total coins earned</h3>
                    <p>{totalCoinsEarned} coins</p>
                </div>

                <div className="statistics-section">
                    <h3>Open vs completed to-dos</h3>
                    <p>{openTodos.length} open / {doneTodos.length} completed</p>
                </div>
            </div>
        </IonModal>
    );
};

export default StatisticsModal;
