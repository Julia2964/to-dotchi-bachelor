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
 * retrieves the `accountId` and `token` from local storage
 * and sends a PUT request with the new name to the backend.
 * On success returns the updated To-Dotchi data,
 * on failure returns the error message from the backend.
 */
export const renameToDotchiInAPI = async (name: string): Promise<{ success: boolean; toDotchi?: ToDotchi; message?: string }> => {
    const accountId = localStorage.getItem("accountId");
    const token = localStorage.getItem("token");

    if (!accountId) {
        console.error("no accountId in localStorage");
        return { success: false, message: "Not logged in." };
    }

    if (!token) {
        console.error("no token in localStorage");
        return { success: false, message: "Not logged in." };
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
        }

        let message = `Renaming failed with status ${response.status}`;
        try {
            const error = await response.json();
            if (error && typeof error.error === "string") {
                message = error.error;
            }
        } catch {
            // no JSON body in error response, keep default message
        }
        return { success: false, message };
    } catch (error) {
        console.error('Networkerror while renaming Todotchi:', error);
        return { success: false, message: "Network error while renaming To-Dotchi." };
    }
};

