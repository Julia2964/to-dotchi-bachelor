/**
 * Represents a to-do item with various optional and required attributes.
 * needed to use a to-do object in the frontend
 */
export interface Todo {
    id: number;
    title: string;
    isDone: boolean;
    dueDate?: string;
    category?: string;
    workload?: number;
}

/**
 * Represents an item with relevant details.
 * Provides information about the item such as its identifier, category, name, image, and cost.
 */
export interface Item {
    id: number;
    category: string;
    description: string;
    image: string;
    price: number;
}

/**
 * represents an item with relevant detail
 * provides information about the item such as its id and shop item reference
 */
export interface ClosetItem {
    id: number;
    item: Item;
}

/**
 * Defines the possible Categorys of an item
 */
export type Category = 'clothing' | 'food' | 'utilities';

/**
 * defines possible categories of an item
 */
export type ClosetCategory = 'hat' | 'shirt' | 'trousers'

/**
 * Represents a to-dotchi with relevant details.
 * Provides information about the to-dotchi
 */
export interface ToDotchi {
    id: number;
    name: string;
    hunger: number;
    thirst: number;
    happiness: number;
    smartness: number;
    sport: number;
    coins: number;
    hatId?: number;
    shirtId?: number;
    trousersId?: number;
}

export interface WornItems {
    hat?: ClosetItem;
    shirt?: ClosetItem;
    trousers?: ClosetItem;
}

export type FaceState = 'standard' | 'blink' | 'look' | 'happy' | 'eat' | 'drink';

export interface DoneTodo {
    id: number;
    title: string;
    dueDate: string;
    category: string;
    workload: number;
}
