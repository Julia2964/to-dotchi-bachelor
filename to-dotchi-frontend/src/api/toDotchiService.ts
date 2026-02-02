import { env } from '../env';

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

