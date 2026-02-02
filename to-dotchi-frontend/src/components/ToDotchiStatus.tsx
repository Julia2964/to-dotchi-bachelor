import React from 'react';
import {ClosetItem, ToDotchi} from '../models/types';
import { getFaceSrc } from './ToDotchiAnimation';

interface Props {
    toDotchi: ToDotchi | undefined,
    onShopClick: () => void,
    onClosetClick: () => void,
    wornItems: {
        hat?: ClosetItem;
        shirt?: ClosetItem;
        trousers?: ClosetItem;
    },
    faceState: 'standard' | 'blink' | 'look' | 'happy' | 'eat' | 'drink';
}

/**
 * renders bar above todotchi to indicate hunger etc.
 * @param value 0-5 dots possible to display render bar
 */
const renderProgressBar = (value: number) => (
    <div className="progress-bar">
        {[...Array(5)].map((_, index) => (
            <div
                key={index}
                className={`progress-part ${index < value ? 'filled' : ''}`}
            />
        ))}
    </div>
);


const ToDotchiStatus: React.FC<Props> = ({toDotchi, onShopClick, onClosetClick, wornItems, faceState}) => {

    const faceSrc = getFaceSrc(faceState)
    return (
        <div className="image-side">
            <img src="/sprites/tamagotchi_largeScreen.png" className="frame" alt="logo"/>
            <img src="/sprites/green_background.png" className="screen-overlay" alt="green-background"/>
            <div className="mood-bar"></div>
            <img src="/sprites/fox_noFace.png" className="fox" alt="to-dotchi"/> {/* base todotchi body*/}
            <img src={faceSrc} className="fox" alt={`to-dotchi face ${faceState}`}/> {/* face */}

            {wornItems.hat && (
                <img src={wornItems.hat.item.image} className="fox" alt="hat"/>
            )}
            {wornItems.shirt && (
                <img src={wornItems.shirt.item.image} className="fox" alt="shirt"/>
            )}
            {wornItems.trousers && (
                <img src={wornItems.trousers.item.image} className="fox" alt="trouser"/>
            )}

            {/* Status Icons + Bars */}
            <img src="/icons/food.png" className="food-icon" alt="food"/>
            <div className="status-bar-food">{renderProgressBar(toDotchi?.hunger ?? 0)}</div>
            <img src="/icons/drink.png" className="drink-icon" alt="drink"/>
            <div className="status-bar-thirst">{renderProgressBar(toDotchi?.thirst ?? 0)}</div>
            <img src="/icons/happy.png" className="happy-icon" alt="happy"/>
            <div className="status-bar-happiness">{renderProgressBar(toDotchi?.happiness ?? 0)}</div>
            <img src="/icons/smart.png" className="smart-icon" alt="smart"/>
            <div className="status-bar-smartness">{renderProgressBar(toDotchi?.smartness ?? 0)}</div>
            <img src="/icons/sport.png" className="sport-icon" alt="sport"/>
            <div className="status-bar-sport">{renderProgressBar(toDotchi?.sport ?? 0)}</div>
            <img src="/icons/shop.png" className="shop-icon" alt="shop" onClick={onShopClick}/>
            <img src="/icons/closet.png" className="closet-icon" alt="closet" onClick={onClosetClick}/>
        </div>)

};

export default ToDotchiStatus;