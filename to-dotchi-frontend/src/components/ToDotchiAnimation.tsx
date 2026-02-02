import React, { useEffect, useState, ReactNode } from 'react';
import {FaceState} from "../models/types";

interface Props {
    children: (faceState: FaceState, triggerHappyFace: () => void, triggerEatFace: () => void, triggerDrinkFace: () => void) => React.ReactNode;
}

/**
 * different todotchi face expressions
 * using timestamp behind GIF, otherwise the browser will not load GIF a second time
 */
export const getFaceSrc = (faceState: FaceState): string => {
    const cacheBuster = `?t=${Date.now()}`;
    switch (faceState) {
        case 'blink':
            return `/sprites/animation/face_blink.gif${cacheBuster}`;
        case 'look':
            return `/sprites/animation/face_left_right.gif${cacheBuster}`;
        case 'happy':
            return `/sprites/animation/face_happy.gif${cacheBuster}`;
        case 'eat':
            console.log("eat animation reached")
            return `/sprites/animation/face_eat.gif${cacheBuster}`;
        case 'drink':
            console.log("drink animation reached")
            return `/sprites/animation/face_drink.gif${cacheBuster}`;
        default:
            return '/sprites/face_standard.png';
    }
};

/**
 * handles face animation of todotchi
 * states: normal, blinking, looking left and right, happy, eating, drinking
 */
const ToDotchiAnimation: React.FC<Props> = ({ children }) => {
    const [faceState, setFaceState] = useState<FaceState>('standard');
    const [isHappy, setIsHappy] = useState(false);
    const [animationStep, setAnimationStep] = useState(0);

    useEffect(() => {
        if (isHappy) return;

        const nextState: FaceState = animationStep % 2 === 0 ? 'blink' : 'look';

        const animationStart = setTimeout(() => {
            setFaceState(nextState); //blink
        }, 0);

        const animationEnd = setTimeout(() => {
            setFaceState('standard'); //standard
        }, 4000);

        const nextStep = setTimeout(() => {
            setAnimationStep((prev) => prev + 1); //left right
        }, 7000);

        return () => {
            clearTimeout(animationStart);
            clearTimeout(animationEnd);
            clearTimeout(nextStep);
        };
    }, [animationStep, isHappy]);

    /**
     * triggers happy animation when to do is marked as done
     */
    const triggerHappyFace = () => {
        setIsHappy(true);
        setFaceState('happy');

        setTimeout(() => {
            setIsHappy(false);
            setFaceState('standard');
            setAnimationStep(prev => prev + 1);
        }, 3000);
    };

    /**
     * trigger eating animation when food was bought
     */
    const triggerEatFace = () => {
        setIsHappy(true);
        setFaceState('eat');
        setTimeout(() => {
            setIsHappy(false);
            setFaceState('standard');
            setAnimationStep(prev => prev + 1);
        }, 5300);
    };

    /**
     * trigger drinking animation when drink was bought
     */
    const triggerDrinkFace = () => {
        setIsHappy(true);
        setFaceState('drink');
        setTimeout(() => {
            setIsHappy(false);
            setFaceState('standard');
            setAnimationStep(prev => prev + 1);
        }, 4000);
    };

    return <>{children(faceState, triggerHappyFace, triggerEatFace, triggerDrinkFace)}</>;
};

export default ToDotchiAnimation;
