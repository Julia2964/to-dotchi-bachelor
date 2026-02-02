import {Item} from '../models/types';
import { env } from '../env';

const token = localStorage.getItem("token");

/**
 * Asynchronous function to fetch a list of items from the server API.
 * Sends a GET request to the specified endpoint and processes the response.
 *
 * If the response is successful, it parses the JSON data and updates the state
 * using a `setItem` function.
 */
export const fetchItemsFromAPI = async (): Promise<Item[] | null> => {
    const token = localStorage.getItem("token");
    if (!token) {
        console.error("no token found, please log in");
        return null;
    }

    try {
        const response = await fetch(`${env.VITE_API_BASE_URL}/api/shop/item`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });
        if (response.ok) {
            return await response.json();
        } else {
            console.error('Error while loading Todos');
            return null;
        }
    } catch (error) {
        console.error('Networkerror while loading Todos:', error);
        return null;
    }
};


/**
 * Sends a request to save the given item to the user's closet.
 * @param item
 */
export const handleBuyClothes = async (item: Item): Promise<{ success: boolean; message?: string }> => {
    const token = localStorage.getItem("token");
    if (!token) {
        console.error("No token found, please log in");
        return { success: false, message: "Please log in first" };
    }

    try {
        console.log(JSON.stringify({ item }))
                const response = await fetch(`${env.VITE_API_BASE_URL}/api/closet`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({ item })
                });

        if (!response.ok) {
            const errorText = await response.text();
            return { success: false, message: errorText || "Buying unsuccessful" };
        }

        const data = await response.json();
        console.log("Item saved to closet:", data);
        return { success: true };
    } catch (error) {
        console.error("Error buying item:", error);
        return { success: false, message: "Network error." };
    }
};


/**
 * Sends a request to change the specified mood of the To-Dotchi in the database
 * @param item
 */
export const handleBuyUtilities = async (item: Item): Promise<{ success: boolean; message?: string }> => {
    const accountId = localStorage.getItem("accountId");
    const token = localStorage.getItem('token');

    if (!token) {
        console.error("No token found.");
        return { success: false, message: "Please log in first." };
    }

    console.log("category of item:", item.category);
    console.log("item send:", item);
    console.log("token send:", token);
    try {
        console.log(JSON.stringify(item))
        const response = await fetch(`${env.VITE_API_BASE_URL}/api/todotchi/${accountId}/${item.category}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(item)
        });
        if (!response.ok) {
            const errorText = await response.text();
            return { success: false, message: errorText || "Buying unsuccessful" };
        }

        const message = await response.text();
        console.log("successful response:", message);
        return { success: true, message };
    } catch (error) {
        console.error("Error buying item:", error);
        return { success: false, message: "Network error during purchase." };
    }
};


