import React, {useEffect} from 'react';
import {
    IonAlert,
    IonButton,
    IonInput,
    IonModal,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonRange,
    IonContent,
    IonItem,
    IonDatetime,
    IonSelect,
    IonSelectOption
} from '@ionic/react';
import {useState} from "react";
import {addTodo, updateTodo} from "../api/todoService";
import { Todo } from '../models/types';


interface AddTodoModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd:() => void;
    todo?: Todo;   // set = edit mode: the form is pre-filled with this to-do
}


const AddTodoModal: React.FC<AddTodoModalProps> = ({ isOpen, onClose, onAdd, todo}) => {
    const [title, setTitle] = useState('');
    const [dueDate, setDueDate] = useState<string | null>(null);
    const [category, setCategory] = useState('');
    const [workload, setWorkload] = useState(1);
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    useEffect(() => {
        if (isOpen && todo) {
            // edit mode: current values of the to-do
            setTitle(todo.title);
            setDueDate(todo.dueDate ?? null);
            setCategory(todo.category ?? '');
            setWorkload(todo.workload ?? 1);
        } else if (isOpen) {
            setTitle('');
            setDueDate(null);
            setCategory('');
            setWorkload(1); // ← automatisch auf "Low"
        }
    }, [isOpen, todo]);

    const handleSave = async () => {
        if (!title.trim()) {
            setAlertMessage("Give your todo a title");
            setShowAlert(true);
            return;
        }

        if (!category) {
            setAlertMessage("Choose a category");
            setShowAlert(true);
            return;
        }

        if (!dueDate) {
            setAlertMessage("Choose a due date");
            setShowAlert(true);
            return;
        }

        try {
            if (todo) {
                const updated = await updateTodo(todo.id, { title, dueDate, category, workload });
                if (!updated) {
                    setAlertMessage("Fehler beim Speichern des To-Dos.");
                    setShowAlert(true);
                    return;
                }
            } else {
                await addTodo({ title, dueDate, category, workload });
            }
            await onAdd();
            onClose();
        } catch {
            setAlertMessage("Fehler beim Speichern des To-Dos.");
            setShowAlert(true);
        }
    };

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose} className="compact-modal">
            <IonHeader>
                <IonToolbar className="modal-toolbar">
                    <IonTitle className="modal-title">{todo ? 'Edit Task' : 'Add Task'}</IonTitle>
                    <IonButton slot="end" fill="clear" onClick={onClose}>
                        ❌
                    </IonButton>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding compact-content">

                <IonItem className="compact-item ion-margin-bottom">
                    <IonInput className="custom-select"
                              placeholder="Enter your task..."
                              value={title}
                              onIonInput={(e) => setTitle(e.detail.value ?? '')} />
                </IonItem>

                <h6 className="ion-margin-bottom">Workload:</h6>
                <IonRange
                    aria-label="Range with ticks"
                    ticks
                    snaps
                    min={1}
                    max={3}
                    value={workload}
                    className="ion-margin-bottom"
                    onIonChange={(e) => setWorkload(e.detail.value as number)}
                ></IonRange>
                <div className="range-labels ion-margin-bottom">
                    <span>Low</span><span>Medium</span><span>High</span>
                </div>

                <IonItem className="ion-margin-bottom compact-item">
                    <IonSelect
                        className="custom-select"
                        placeholder="Choose Category"
                        value={category}
                        onIonChange={(e) => setCategory(e.detail.value!)}
                    >
                        <IonSelectOption value="studying">Studying</IonSelectOption>
                        <IonSelectOption value="sport">Sport</IonSelectOption>
                        <IonSelectOption value="household">Household</IonSelectOption>
                        <IonSelectOption value="other_stuff">Other Stuff</IonSelectOption>
                    </IonSelect>
                </IonItem>

                <div className="due-to-date ion-margin-bottom">
                    <h6 className="ion-margin-bottom">Due to Date:</h6>
                    <IonDatetime
                        presentation="date"
                        value={dueDate ? dueDate.slice(0, 19) : undefined}
                        onIonChange={(e) => {
                            const value = e.detail.value;
                            if (Array.isArray(value) && value.length > 0) {
                                setDueDate(value[0]);
                            } else if (typeof value === 'string') {
                                setDueDate(value);
                            }
                        }}
                    />
                </div>

                <div className="compact-add">
                    <IonButton size="small" onClick={handleSave}>
                        {todo ? 'Save' : 'Add'}
                    </IonButton>
                </div>
                <IonAlert
                    isOpen={showAlert}
                    onDidDismiss={() => setShowAlert(false)}
                    header="Missing Input"
                    message={alertMessage}
                    buttons={['OK']}
                    cssClass="custom-alert-class"
                />
            </IonContent>
        </IonModal>
    );
};

export default AddTodoModal;
