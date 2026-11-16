import {IonContent, IonHeader, IonPage, IonToolbar, IonButton} from '@ionic/react';
import React, {useEffect, useState} from 'react';
import {fetchToDotchiFromAPI } from '../api/toDotchiService';
import {handleBuyClothes, handleBuyUtilities} from '../api/shopService';
import {fetchClosetItems, toggleWearItem} from '../api/closetService';
import { updateOutfitInBackend } from '../api/closetService';
import ToDotchiStatus from "../components/ToDotchiStatus";
import ShopModal from "../components/ShopModal";
import {Item, ToDotchi, Todo, Category, ClosetCategory, WornItems, ClosetItem} from "../models/types";
import {fetchTodosFromAPI, handleDone} from '../api/todoService';
import {fetchItemsFromAPI} from "../api/shopService";
import AddTodoModal from '../components/AddTodoModal';
import TodoList from '../components/TodoList';
import HistoryModal from '../components/HistoryModal';
import ClosetModal from "../components/ClosetModal";
import { useHistory } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import ToDotchiAnimation from "../components/ToDotchiAnimation";
import { env } from '../env';
/*css*/
import './stylesheets/Home.css'
import '../components/stylesheets/ShopModal.css'
import '../components/stylesheets/TodoList.css'
import '../components/stylesheets/AddTodoModal.css'
import '../components/stylesheets/ClosetModal.css'
import '../components/stylesheets/ToDotchiStatus.css'


const Home: React.FC = () => {
    const [showModal, setShowModal] = useState(false);
    const [showShopModal, setShowShopModal] = useState(false);
    const [showHistoryModal, setShowHistoryModal] = useState(false);
    const [showClosetModal, setShowClosetModal] = useState(false);
    const [showRenameModal, setShowRenameModal] = useState(false);
    const [renameInput, setRenameInput] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<Category>('food');
    const [currentCategory, setCurrentCategory] = useState<ClosetCategory>('hat');
    const [todos, setTodos] = useState<Todo[]>([]);
    const [item, setItem] = useState<Item[]>([]);
    const [toDotchi, setToDotchi] = useState<ToDotchi>();
    const [wornItems, setWornItems] = useState<WornItems>({});
    const [closetItems, setClosetItems] = useState<ClosetItem[]>([]);
    const history = useHistory();




    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            console.error("Kein Token gefunden. Weiterleitung zum Login.");
            history.push('/login');
            return;
        }

        fetchToDotchiFromAPI();
        loadTodos();
    }, []);
        /**
     * TODO: in closetService auslagern
     * Asynchronous function to fetch a hash-list of moods and todos from the server API.
     * Sends a GET request to the specified endpoint and processes the response.
     *
     * If the response is successful, it parses the JSON data
     */
    useEffect(() => {
        fetchToDotchiFromAPI();
        loadTodos()
    }, []);

    const loadTodos = async () => {
        const data = await fetchTodosFromAPI();
        if (data) {
            setTodos(data);
        }
    };

    useEffect(() => {
        const fetch = async () => {
            const data = await fetchItemsFromAPI();
            if (data) {
                setItem(data);
            }
        };
        fetch();
    }, []);

    const handleBuy = async (item: Item): Promise<{ success: boolean; message?: string }> => {
        if (item.category === 'hat' || item.category === 'trousers' || item.category === 'shirt') {
            return await handleBuyClothes(item);
        } else {
            return await handleBuyUtilities(item);
        }
    };



    /**
     * TODO: in closetService auslagern
     * Updates the currently worn item state.
     *
     * This function toggles the given clothing item in the local `wornItems` state,
     * updates the state accordingly, and sends the updated outfit to the backend.
     * If the backend request fails, the error is logged to the console.
     * @param item closet item to wear or remove
     */
    const handleWearItem = async (item: ClosetItem) => {
        const updated = toggleWearItem(wornItems, item);
        setWornItems(updated);

        try {
            await updateOutfitInBackend({
                hatId: updated.hat?.id ?? null,
                shirtId: updated.shirt?.id ?? null,
                trousersId: updated.trousers?.id ?? null
            });
        } catch (error) {
            console.error("error while saving outfit:", error);
        }
    };

    useEffect(() => {
        /**
         * Fetches ToDotchi data and associated clothing items from the backend.
         *
         * This function is called when the component mounts. It retrieves ToDotchi data,
         * updates the local state via `setToDotchi`, and fetches the available closet items.
         * Based on the item IDs returned from the backend, it sets the current worn outfit.
         */
        const fetchToDotchi = async () => {
            const data = await fetchToDotchiFromAPI();
            if (data) {
                setToDotchi(data);

                const closet = await fetchClosetItems();
                setClosetItems(closet);
                // Worn items vom Backend übernehmen
                setWornItems({
                    hat: closet.find(item => item.id === data.hatId),
                    shirt: closet.find(item => item.id === data.shirtId),
                    trousers: closet.find(item => item.id === data.trousersId),
                });
            }
        };

        fetchToDotchi();
        loadTodos();
    }, []);

    const handleRenameToDotchi = async () => {
        const trimmedName = renameInput.trim();
        if (!trimmedName || trimmedName.length > 20) {
            alert('Name must be between 1 and 20 characters');
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${env.VITE_API_BASE_URL}/api/todotchi/${toDotchi?.id}/name`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ name: trimmedName }),
            });

            if (response.ok) {
                const updatedToDotchi = await response.json();
                setToDotchi(updatedToDotchi);
                setShowRenameModal(false);
            } else {
                alert('Failed to rename ToDotchi. Name must be between 1 and 20 characters.');
            }
        } catch (error) {
            console.error('Error renaming ToDotchi:', error);
            alert('An error occurred while renaming ToDotchi.');
        }
    };


    /**
     * Handles the click event for resetting all user data.
     *
     * - Shows a confirmation prompt to the user.
     * - If confirmed, sends a POST request to the backend to delete all relevant data.
     * - Alerts the user of success or failure and optionally reloads the page.
     */
    const handleResetClick = async () => {
        const confirmed = window.confirm('Are you sure you want to reset all your data? This cannot be undone.');
        if (confirmed) {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(`${env.VITE_API_BASE_URL}/api/account/reset`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                });

                if (response.ok) {
                    alert('All data has been reset. Please log in again.');
                    window.location.href = '/login';
                } else {
                    alert('Reset failed. Please try again.');
                }
            } catch (error) {
                console.error('Reset failed', error);
                alert('Something went wrong while resetting.');
            }
        }
    };

    /**
     * Handles the logout
     *
     * Deletes token and sends to login page
     * */
    const handleLogout = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Firebase signOut failed:", error);
        }

        localStorage.removeItem('token');
        localStorage.removeItem('accountId');

        history.push('/login');
    };


    /**
     * Returns Ionic UI for Home
     */
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <div className="title-bar">
                        <div className="coin-display">
                            <img src="/icons/coin.png" alt="Coin" className="coin-icon"/>
                            <span className="coin-amount">{toDotchi?.coins ?? 0}</span>
                        </div>

                        <h1 className="title">To-Dotchi</h1>

                        <button className="logout-button" aria-label="Logout" onClick={handleLogout}>
                            <img src="/icons/logout.png"  alt="Logout"/>
                        </button>
                    </div>

                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <div className="fixed-background"></div>
                <div className="container">
                    <div className="todotchi-name">
                        {toDotchi?.name ?? 'test'}
                        <button 
                            aria-label="Rename ToDotchi" 
                            onClick={() => {
                                if (toDotchi) {
                                    setRenameInput(toDotchi.name);
                                    setShowRenameModal(true);
                                }
                            }}
                            style={{
                                marginLeft: '10px',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '5px',
                                fontSize: '1rem',
                                color: 'var(--pink-main)'
                            }}
                        >
                            ✎
                        </button>
                    </div>
                        <ToDotchiAnimation>
                            {(faceState, triggerHappyFace, triggerEatFace, triggerDrinkFace) => (
                                <>
                                    <div className="image-side">
                                        <ToDotchiStatus toDotchi={toDotchi} onShopClick={() => setShowShopModal(true)}
                                                        onClosetClick={() => setShowClosetModal(true)}
                                                        wornItems={wornItems}
                                                        faceState={faceState}/>

                                        <div className="todo-side">
                                            <div className="todo-part">
                                                <AddTodoModal
                                                    isOpen={showModal}
                                                    onClose={() => setShowModal(false)}
                                                    onAdd={loadTodos}/>
                                                <TodoList
                                                    todos={todos}
                                                    handleDone={(id) => handleDone(id, setTodos, setToDotchi, triggerHappyFace)}
                                                    onAddClick={() => setShowModal(true)}/>
                                                <IonButton className="achieved-button" fill="clear"
                                                           onClick={() => setShowHistoryModal(true)}>
                                                    History
                                                </IonButton>
                                            </div>
                                            <div className="reset-part">
                                                <IonButton className="reset-button" fill="clear" onClick={handleResetClick}>
                                                    Dev: Reset
                                                </IonButton>
                                            </div>
                                        </div>
                                    </div>


                                    <ShopModal
                                    isOpen={showShopModal}
                                    onClose={() => setShowShopModal(false)}
                                    toDotchiCoins={toDotchi?.coins ?? 0}
                                    shopItems={item}
                                    selectedCategory={selectedCategory}
                                    setSelectedCategory={setSelectedCategory}
                                    handleBuy={handleBuy}
                                    refreshToDotchi={async () => {
                                        const updated = await fetchToDotchiFromAPI();
                                        if (updated) setToDotchi(updated);
                                    }}
                                    closetItems={closetItems}
                                    triggerEatFace={triggerEatFace}
                                    triggerDrinkFace={triggerDrinkFace}/>

                                    <ClosetModal
                                        isOpen={showClosetModal}
                                        onClose={() => setShowClosetModal(false)}
                                        currentCategory={currentCategory}
                                        setCurrentCategory={setCurrentCategory}
                                        onWear={handleWearItem}
                                        wornItems={wornItems}
                                    />

                                    <HistoryModal
                                        isOpen={showHistoryModal}
                                        onClose={() => setShowHistoryModal(false)}
                                    />

                                    {showRenameModal && toDotchi && (
                                        <div style={{
                                            position: 'fixed',
                                            top: 0,
                                            left: 0,
                                            right: 0,
                                            bottom: 0,
                                            background: 'rgba(0,0,0,0.5)',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            zIndex: 1000
                                        }}>
                                            <div style={{
                                                background: 'white',
                                                padding: '20px',
                                                borderRadius: '10px',
                                                textAlign: 'center'
                                            }}>
                                                <input
                                                    type="text"
                                                    value={renameInput}
                                                    onChange={(e) => setRenameInput(e.target.value)}
                                                    style={{
                                                        padding: '10px',
                                                        fontSize: '1.2rem',
                                                        width: '200px',
                                                        marginBottom: '10px'
                                                    }}
                                                    placeholder="Enter new name"
                                                />
                                                <br />
                                                <button
                                                    aria-label="Save name"
                                                    onClick={handleRenameToDotchi}
                                                    style={{
                                                        padding: '10px 20px',
                                                        fontSize: '1rem',
                                                        background: 'var(--pink-light)',
                                                        border: '2px solid var(--pink-main)',
                                                        borderRadius: '5px',
                                                        cursor: 'pointer',
                                                        marginRight: '10px'
                                                    }}
                                                >
                                                    Save
                                                </button>
                                                <button
                                                    onClick={() => setShowRenameModal(false)}
                                                    style={{
                                                        padding: '10px 20px',
                                                        fontSize: '1rem',
                                                        background: '#f0f0f0',
                                                        border: '2px solid #ccc',
                                                        borderRadius: '5px',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                        </ToDotchiAnimation>
                </div>
            </IonContent>
        </IonPage>
    );
}; export default Home;
