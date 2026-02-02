import React, { useState } from 'react';
import {IonAlert, IonPage, IonContent, IonInput, IonButton, IonHeader, IonTitle, IonToolbar, IonText} from '@ionic/react';

import { signInWithEmailAndPassword, setPersistence, browserSessionPersistence } from "firebase/auth";
import './stylesheets/Login.css';
import { auth } from '../firebaseConfig';
import {GoogleAuthProvider, signInWithPopup} from "firebase/auth";
import { useHistory } from 'react-router-dom';
import { env } from '../env';

const Login: React.FC = () => {
    const [mail, setEmail] = useState(''); //local variable for email
    const [password, setPassword] = useState(''); //local variable for password
    const [errorMessage, setErrorMessage] = useState('');
    const [showCreatePopup, setShowCreatePopup] = useState(false);
    const [newName, setNewName] = useState("");
    const [accountId, setAccountId] = useState<number | null>(null);
    const history = useHistory(); //access the browser history to navigate through pages
    const [showAlert, setShowAlert] = useState(false);
    const token = localStorage.getItem("token");

    /**
     * Handles login via Mail sign-in.
     *
     * 1. Authenticates the user using Firebase.
     * 2. Sends the user's email to the backend to check if a ToDotchi already exists.
     * 3. If the user has a ToDotchi, navigates to the home screen.
     * 4. If not, shows the create-popup and stores the account ID.
     *
     * Shows a user-friendly error message if anything goes wrong during the process.
     */
    const handleLogin = async () => {
        try {
            await setPersistence(auth, browserSessionPersistence);
            await signInWithEmailAndPassword(auth, mail, password);
            console.log("Login successful!");
            console.log(mail);


            const response = await fetch(`${env.VITE_API_BASE_URL}/api/account/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    mail: mail
                }),
            });

            if (!response.ok) {
                throw new Error("Backend-Login failed");
            }

            const result = await response.json();
            console.log("Backend-Login:", result);

            localStorage.setItem("token", result.token); // JWT (wenn vom Backend geliefert)
            localStorage.setItem("accountId", result.accountId);

            setTimeout(() => {
                if (result.hasToDotchi) {
                    history.push('/home');
                } else {
                    setAccountId(result.accountId);
                    setShowCreatePopup(true);
                }
            }, 100);
        } catch (error) {
            const err = error as any;
            console.error("Login failed", error);
            setErrorMessage(err.message || "Unknown error during login");
            setShowAlert(true);
        }
    };


    /**
     * Handles login via Google sign-in popup.
     *
     * 1. Authenticates the user with Google using Firebase.
     * 2. Sends the user's email to the backend to check if a ToDotchi already exists.
     * 3. If the user has a ToDotchi, navigates to the home screen.
     * 4. If not, shows the create-popup and stores the account ID.
     *
     * Shows a user-friendly error message if anything goes wrong during the process.
     */
    const handleGoogleLogin = async () => {
        const provider = new GoogleAuthProvider(); // initializes Google login provider
        try {
            await setPersistence(auth, browserSessionPersistence); // sets session
            const result = await signInWithPopup(auth, provider); // opens pop-up to sign-in
            const mail = result.user.email;
            console.log("Google Login successful:", mail);

            // Call backend with email just like handleLogin
            const response = await fetch(`${env.VITE_API_BASE_URL}/api/account/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ mail }),
            });

            if (!response.ok) {
                throw new Error("Backend-Login failed");
            }

            const backendResult = await response.json();
            console.log("Backend-Login:", backendResult);

            // saves JWT and accountId from backend response, not firebase
            localStorage.setItem("token", backendResult.token);
            localStorage.setItem("accountId", backendResult.accountId);

            if (backendResult.hasToDotchi) {
                history.push('/home');
            } else {
                setAccountId(backendResult.accountId);
                setShowCreatePopup(true);
            }
        } catch (error) {
            const err = error as any;
            setErrorMessage(err.message || "Unknown error during Google login");
            setShowAlert(true);
        }
    };


    /**
     * Creates a new ToDotchi for the currently logged-in user.
     *
     * Sends a POST request to the backend with the desired name and account ID.
     * If successful, navigates to the home screen.
     * If the request fails, logs the error to the console.
     */
    const createToDotchi = async () => {
        try {
            const response = await fetch(`${env.VITE_API_BASE_URL}/api/todotchi/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: newName
                }),
            });

            if (response.ok) {
                console.log("ToDotchi erstellt mit Name: ", newName);
                history.push('/home');
            } else {
                console.error("Fehler beim Erstellen");
            }
        } catch (err) {
            console.error("Request fehlgeschlagen:", err);
        }
    };


    /**
     * Returns Ionic UI for Login
     */
    return (
        <IonPage>
            <IonContent>
                <div className="login-container">
                    <div className="login-box">
                        <h2 className="login-title">Welcome to To-Dotchi</h2>

                        <IonInput
                            className="login-input"
                            placeholder="email address"
                            type="email"
                            value={mail}
                            onIonChange={(e) => setEmail(e.detail.value!)}
                        />
                        <IonInput
                            className="login-input"
                            placeholder="passwort"
                            type="password"
                            value={password}
                            onIonChange={(e) => setPassword(e.detail.value!)}
                        />
                        <IonButton expand="block" className="login-button" onClick={handleLogin}>
                            Login
                        </IonButton>
                        <IonButton fill="clear" className="login-link" routerLink="/register">
                            Don't have an account? <br /> Sign up
                        </IonButton>

                        <div className="or-divider">
                            <span>or</span>
                        </div>

                        <IonButton expand="block" className="login-button login-google" onClick={handleGoogleLogin}>
                            Continue with Google
                        </IonButton>
                    </div>
                </div>
                {showCreatePopup && (
                    <div className="popup">
                        <h3>Erstelle deinen ToDotchi</h3>
                        <img src="/sprites/fox.png" alt="Tamagotchi" className="tamagotchi-image" />
                        <input
                            type="text"
                            placeholder="Name deines ToDotchis"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                        />
                        <button onClick={createToDotchi}>Anlegen</button>
                    </div>
                )}
                <IonAlert
                    isOpen={showAlert}
                    onDidDismiss={() => setShowAlert(false)}
                    header="Login failed"
                    message="Invalid Password or Email"
                    buttons={['OK']}
                    cssClass="custom-alert-class"
                />
            </IonContent>
        </IonPage>
    );
};

export default Login;