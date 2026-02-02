import { ClosetItem, ClosetCategory } from '../models/types';
import { env } from '../env';


const token = localStorage.getItem("token");

/**
 * fetches all shop items that were bought and saved in closet
 * to display in closet modal
 */
export const fetchClosetItems = async (): Promise<ClosetItem[]> => {
    const token = localStorage.getItem("token");
    if (!token) {
        throw new Error("no token in localStorage");
    }

    const response = await fetch('/api/closet', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch closet items: ${response.status}`);
    }

    return response.json();
};


/**
 * Handles clothing logic for a To-Dotchi character.
 * If the item is already worn, it will be removed.
 * If not, it will be set as worn in the corresponding category.
 *
 * @param prev - The current state of worn items
 * @param item - The item to wear/unwear
 * @returns The new state of worn items
 */
export const toggleWearItem = (
    prev: { hat?: ClosetItem; shirt?: ClosetItem; trousers?: ClosetItem },
    item: ClosetItem
): { hat?: ClosetItem; shirt?: ClosetItem; trousers?: ClosetItem } => {
    const category = item.item.category as ClosetCategory;
    const currentlyWornItem = prev[category];

    if (currentlyWornItem?.id === item.id) {
        const updated = { ...prev };
        delete updated[category];
        return updated;
    }

    return {
        ...prev,
        [category]: item
    };
};

/**
 * when new clothes are selected or unselected, sends request to backend to update clothing parameters
 * @param outfit current clothing parameter
 */
export const updateOutfitInBackend = async (outfit: {
    hatId?: number | null;
    shirtId?: number | null;
    trousersId?: number | null;
}) => {
    const accountId = localStorage.getItem("accountId");
    const token = localStorage.getItem("token");

    const response = await fetch(`${env.VITE_API_BASE_URL}/api/todotchi/${accountId}/outfit`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(outfit)
    });

    if (!response.ok) {
        throw new Error('Error updating outfit');
    }
};

