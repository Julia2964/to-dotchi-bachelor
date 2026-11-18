import { env } from '../env';
import { ToDotchi } from '../models/types';

/**
 * Fetches the To-Dotchi data for the currently logged-in account.
 * retrieves the `accountId` from local storage
 * and sends a GET request to the backend to load the corresponding To-Dotchi data.
 */
export const fetchToDotchiFromAPI = async () => {
    const accountId = localStorage.getItem("accountId");
    const token = localStorage.getItem("token");

    if (!accountId) {
        console.error("no accountId in localStorage");
        return null;
    }

    if (!token) {
        console.error("no token in localStorage");
        return null;
    }

    try {
        const response = await fetch(`${env.VITE_API_BASE_URL}/api/todotchi/${accountId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        });

        if (response.ok) {
            const data = await response.json();
            return data;
        } else {
            console.error(`Error loading Todotchi with Id ${accountId}: Status ${response.status}`);
            return null;
        }
    } catch (error) {
        console.error('Networkerror while loading Todotchi:', error);
        return null;
    }
};

/**
 * Renames the To-Dotchi of the currently logged-in account.
 * retrieves the `accountId` from local storage
 * and sends a PUT request to the backend with the new name.
 * Returns an object with `success`, the updated To-Dotchi on success
 * and an error `message` if the backend rejects the name.
 */
export const renameToDotchiInAPI = async (name: string): Promise<{ success: boolean; toDotchi?: ToDotchi; message?: string }> => {
    const accountId = localStorage.getItem("accountId");
    const token = localStorage.getItem("token");

    if (!accountId) {
        console.error("no accountId in localStorage");
        return { success: false, message: "You are not logged in." };
    }

    if (!token) {
        console.error("no token in localStorage");
        return { success: false, message: "You are not logged in." };
    }

    try {
        const response = await fetch(`${env.VITE_API_BASE_URL}/api/todotchi/${accountId}/name`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({ name }),
        });

        if (response.ok) {
            const data = await response.json();
            return { success: true, toDotchi: data };
        } else {
            const data = await response.json().catch(() => null);
            const message = data?.error ?? `Error renaming Todotchi: Status ${response.status}`;
            console.error(message);
            return { success: false, message };
        }
    } catch (error) {
        console.error('Network error while renaming Todotchi:', error);
        return { success: false, message: "Network error while renaming Todotchi." };
    }
};

