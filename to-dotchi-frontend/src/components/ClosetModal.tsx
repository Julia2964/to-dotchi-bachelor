import React, {useEffect, useState} from 'react';
import {IonButton, IonContent, IonHeader, IonLabel, IonModal, IonSegment, IonSegmentButton, IonSpinner, IonTitle, IonToolbar} from "@ionic/react";
import {ClosetCategory, ClosetItem} from '../models/types';
import { fetchClosetItems } from '../api/closetService';

interface ClosetModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentCategory: ClosetCategory;
    setCurrentCategory: (category: ClosetCategory) => void;
    onWear: (item: ClosetItem) => void;
    wornItems: {
        hat?: ClosetItem;
        shirt?: ClosetItem;
        trousers?: ClosetItem;
    };
}


const ClosetModal: React.FC<ClosetModalProps> = ({ isOpen, onClose, currentCategory, setCurrentCategory, onWear, wornItems}) => {
    const [closetItems, setClosetItems] = useState<ClosetItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (isOpen) {
            setLoading(true);
            fetchClosetItems()
                .then(setClosetItems)
                .catch((error) => console.error(error))
                .finally(() => setLoading(false));
        }
    }, [isOpen]);

    const filteredItems = closetItems.filter(
        (closetItem) => closetItem.item.category === currentCategory
    );


    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose} className="shop-modal">
            <IonHeader>
                <IonToolbar color="light">
                    <IonTitle className="shop-title">Closet</IonTitle>
                    <IonButton slot="end" fill="clear" onClick={onClose}>
                        ❌
                    </IonButton>
                </IonToolbar>
            </IonHeader>
            <IonContent className="shop-content ion-padding">
                <div className="closet-background">
                <div className="closet-toggle-buttons">
                    <IonSegment value={currentCategory}
                                onIonChange={(e) => setCurrentCategory(e.detail.value as ClosetCategory)}>
                        <IonSegmentButton value="hat">
                            <IonLabel>Hats</IonLabel>
                        </IonSegmentButton>
                        <IonSegmentButton value="shirt">
                            <IonLabel>Shirts</IonLabel>
                        </IonSegmentButton>
                        <IonSegmentButton value="trousers">
                            <IonLabel>Trousers</IonLabel>
                        </IonSegmentButton>
                    </IonSegment>
                </div>

                <div className="shop-items">
                    {loading ? (
                        <IonSpinner name="dots" />
                    ) : (
                        filteredItems.map((item) => (
                            <div key={item.id} className="shop-item">
                                <img src={item.item.image} alt={item.item.description} className="closet-item-image"/>
                                <p>{item.item.description}</p>
                                <IonButton
                                    size="small"
                                    className="buy-button"
                                    onClick={() => onWear(item)}>
                                    {wornItems[currentCategory]?.id === item.id ? 'Take off' : 'Put on'}
                                </IonButton>
                            </div>
                        ))
                    )}
                </div>
                </div>
            </IonContent>
        </IonModal>
    );
};

export default ClosetModal;