import React, {useState, useEffect} from 'react';
import {IonButton, IonContent, IonHeader, IonLabel, IonModal, IonSegment, IonSegmentButton, IonTitle, IonToolbar, useIonAlert} from "@ionic/react";
import {Item, Category, ClosetItem} from '../models/types';
import '../theme/global.css'
import { handleBuyClothes, handleBuyUtilities} from '../api/shopService';

interface ShopModalProps {
    isOpen: boolean;
    onClose: () => void;
    toDotchiCoins: number;
    shopItems: Item[];
    selectedCategory: Category;
    setSelectedCategory: (category: Category) => void;
    handleBuy: (item: Item) => Promise<{ success: boolean; message?: string }>;
    refreshToDotchi: () => Promise<void>;
    closetItems: ClosetItem[];
    triggerEatFace: () => void;
    triggerDrinkFace: () => void;
}

const ShopModal: React.FC<ShopModalProps> = ({
                                                 isOpen,
                                                 onClose,
                                                 toDotchiCoins,
                                                 shopItems,
                                                 selectedCategory,
                                                 setSelectedCategory,
                                                 refreshToDotchi,
                                                 closetItems,
                                                 triggerEatFace,
                                                 triggerDrinkFace
                                             }) => {
    const [, setErrorMessage] = useState<string | null>(null);
    const [present] = useIonAlert();
    const [localClosetItems, setLocalClosetItems] = useState<ClosetItem[]>(closetItems);

    useEffect(() => {
        setLocalClosetItems(closetItems);
    }, [closetItems]);

    const handleBuyItem = async (item: Item) => {
        let result;

        switch (item.category) {
            case "hat":
            case "trousers":
            case "shirt":
                result = await handleBuyClothes(item);
                break;

            case "food":
            case "drinks":
            case "toys":
            case "sport":
            case "study":
                result = await handleBuyUtilities(item);
                break;

            default:
                console.log("Item category not handled", item.category);
                result = {success: false, message: "This category is not yet supported."};
                break;
        }


        if (!result || !result.success) {
            let header = 'Error while buying';
            const message = result.message || "Unknown error while buying.";

            const msgLower = message.toLowerCase();

            if (msgLower.includes("coins")) {
                header = "Coins Problem :(";
            } else if (msgLower.includes("hungry") || msgLower.includes("hungry") || msgLower.includes("full")) {
                header = "Full :)";
            } else if (msgLower.includes("thirst") || msgLower.includes("thirsty") || msgLower.includes("hydrated")) {
                header = "Hydrated :)";
            } else if (msgLower.includes("happiness") || msgLower.includes("happy")) {
                header = "Happy :)";
            } else if (msgLower.includes("smartness") || msgLower.includes("learn")) {
                header = "Smart :)";
            } else if (msgLower.includes("sport")) {
                header = "Sporty :)";
            }

            present({
                header,
                message,
                buttons: ['OK'],
                cssClass: 'custom-alert-class',
            });
            setErrorMessage(message);
        } else {

            if (item.category === 'food') {
                triggerEatFace();
            } else if (item.category === 'drinks') {
                triggerDrinkFace();
            }

            // Erfolgsmeldungen je nach Kategorie
            let successHeader = "Success!";
            let successMessage = "Item successfully bought.";

            switch (item.category) {
                case "food":
                   successHeader = "Yummy!";
                   successMessage = "That was delicious";
                   break;
                case "drinks":
                   successHeader = "Glug Glug Glug!";
                   successMessage = "Refreshing";
                   break;
                case "toys":
                    successHeader = "Play Time!";
                    successMessage = "So funny";
                    break;
                case "sport":
                    successHeader = "Sporty!";
                    successMessage = "You should hit the gym too";
                    break;
                case "study":
                    successHeader = "Study Time!";
                    successMessage = "Academic weapon ";
                    break;
                case "hat":
                case "trousers":
                case "shirt":
                    successHeader = "Clothing!";
                    successMessage = "Shopping queen/king";
                    break;
            }

            present({
                header: successHeader,
                message: successMessage,
                buttons: ['OK'],
                cssClass: 'custom-alert-class',
            });

            setErrorMessage(null);
            setLocalClosetItems((prev) => [
                ...prev,
                { item: item } as ClosetItem,
            ]);
            await refreshToDotchi();
            onClose();
        }
    };



    const filteredItems = shopItems.filter((item: Item) => {
        if (selectedCategory === 'food') {
            return item.category === 'food' || item.category === 'drinks';
        } else if (selectedCategory === 'clothing') {
            return ['hat', 'shirt', 'trousers'].includes(item.category);
        } else if (selectedCategory === 'utilities') {
            return item.category === 'sport' || item.category === 'toys' || item.category === 'study';
        }
        return true;
    });

    const clothingCategories = ['hat', 'shirt','trousers'];
    const isClothing = (item: Item) => clothingCategories.includes(item.category);

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose} className="shop-modal">
            <IonHeader>
                <IonToolbar color="light">
                    <IonTitle className="shop-title">Shop</IonTitle>
                    <IonButton slot="end" fill="clear" onClick={onClose}>
                        ❌
                    </IonButton>
                </IonToolbar>
            </IonHeader>
            <IonContent className="shop-content ion-padding">
                <div className="shop-background">
                    <div className="coin-display-shop">
                        <img src="/icons/coin.png" alt="Coin" className="coin-icon" />
                        <span className="coin-amount">{toDotchiCoins}</span>
                    </div>

                    <div className="shop-toggle-buttons">
                        <IonSegment value={selectedCategory}
                                    onIonChange={(e) => setSelectedCategory(e.detail.value as Category)}>
                            <IonSegmentButton value="food">
                                <IonLabel>Food & Drinks</IonLabel>
                            </IonSegmentButton>
                            <IonSegmentButton value="clothing">
                                <IonLabel>Clothing</IonLabel>
                            </IonSegmentButton>
                            <IonSegmentButton value="utilities">
                                <IonLabel>Utilities</IonLabel>
                            </IonSegmentButton>
                        </IonSegment>
                    </div>

                    <div className="shop-items">
                        {filteredItems.map((item) => {
                            const alreadyOwned = isClothing(item) &&
                                localClosetItems.some(
                                    (closetItem) => closetItem.item.id === item.id
                                );
                            const isAffordable = item.price <= toDotchiCoins;
                            const isDisabled = alreadyOwned || !isAffordable;
                            const buttonLabel = alreadyOwned
                                ? "Already bought"
                                : isAffordable
                                    ? "Buy"
                                    : "Not enough coins";

                            return (
                                <div key={item.id} className={`shop-item${!isAffordable ? ' unaffordable' : ''}`}>
                                    <img src={item.image} className="shop-item-image" />
                                    <div className="shop-item-info">
                                        <h3>{item.description}</h3>
                                        <p className="shop-cost">🪙 {item.price}</p>
                                        <IonButton
                                            size="small"
                                            className="buy-button"
                                            disabled={isDisabled}
                                            onClick={() => handleBuyItem(item)}
                                        >
                                            {buttonLabel}
                                        </IonButton>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </IonContent>
        </IonModal>
    );
};

export default ShopModal;
