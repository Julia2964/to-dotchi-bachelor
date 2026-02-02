import React, { useState } from 'react';
import {
    IonAlert,
    IonPage,
    IonContent,
    IonInput,
    IonButton,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonText
} from '@ionic/react';

import './stylesheets/Login.css'; // Reuse the same design!
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebaseConfig';
import { useHistory } from 'react-router-dom';

const Register: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [showAlert, setShowAlert] = useState(false);
    const history = useHistory();

    const handleRegister = async () => {
        setErrorMessage('');
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            console.log("Registration successful!");
            history.push('/login');
        } catch (error: any) {
            console.error("Error during registration:", error);
            setErrorMessage(error.message);
            setShowAlert(true);
        }
    };

    return (
        <IonPage>
            <IonContent>
                <div className="login-container">
                    <div className="login-box">
                        <h2 className="login-title">Join To-Dotchi</h2>

                        <IonInput
                            className="login-input"
                            placeholder="email address"
                            type="email"
                            value={email}
                            onIonChange={(e) => setEmail(e.detail.value!)}
                        />
                        <IonInput
                            className="login-input"
                            placeholder="passwort"
                            type="password"
                            value={password}
                            onIonChange={(e) => setPassword(e.detail.value!)}
                        />
                        <IonButton expand="block" className="login-button" onClick={handleRegister}>
                            Registrieren
                        </IonButton>

                        <IonButton fill="clear" className="login-link" routerLink="/login">
                            Already have an account? Login
                        </IonButton>
                    </div>
                </div>
                <IonAlert
                    isOpen={showAlert}
                    onDidDismiss={() => setShowAlert(false)}
                    header="Registration failed"
                    message="Invalid password or email"
                    buttons={['OK']}
                    cssClass="custom-alert-class"
                />
            </IonContent>
        </IonPage>
    );
};

export default Register;

