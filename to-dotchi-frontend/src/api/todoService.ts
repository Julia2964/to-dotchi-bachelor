import { Todo } from '../models/types';
import { fetchToDotchiFromAPI } from "../api/toDotchiService";
import { ToDotchi } from "../models/types";
import { env } from '../env';

/**
 * Fetches to-do items from the server asynchronously and updates the application state.
 *
 * This function sends a `GET` request to the specified API endpoint to retrieve
 * a list of to-do items. If the request is successful, the response data is parsed
 * as JSON and passed to the `setTodos` function to update the state.
 * In case of an error or unsuccessful response, appropriate error messages
 * are logged to the console.
 */
export const fetchTodosFromAPI = async () => {
    try {
        const token = localStorage.getItem("token");
        if (!token) {
            console.error("no token in localStorage");
            return null;
        }
        const response = await fetch(`${env.VITE_API_BASE_URL}/api/todos`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
                "Authorization": `Bearer ${token}`
            },
        });
        if (response.ok) {
            const data = await response.json();
            return data;
        } else {
            console.error('Error loading todos:', response.status);
            return null;
        }
    } catch (error) {
        console.error('Error fetching todos:', error);
        return null;
    }
};


/**
 * Adds a new to-do item to the list by sending a POST request to the given API endpoint.
 * The to-do item contains a title and a completed status. If the title is empty or consists
 * only of whitespace, the function will not proceed. On successful creation of the to-do,
 * the title input is reset and a success message is displayed. If the request fails, an
 * error message or network error alert is shown.
 */
export const addTodo = async (todo: {
    title: string;
    dueDate: string | null;
    category: string;
    workload: number;
    }) =>{
    const token = localStorage.getItem("token");

    if (!token) {
        console.error("no token in localStorage");
        return;
    }

        const newTodo = {
            ...todo,
            isDone: false
        };

        try {
            const response = await fetch(`${env.VITE_API_BASE_URL}/api/todos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(newTodo),
            });

            if (response.ok) {
                console.log('To-Do added successfully!');
            } else {
                console.error('Request Error while saving To-Do, missing Todo Parameters?');
            }
        } catch (error) {
            console.error(error,"Oops, something went wrong.");
        }
};

/**
 * Updates an existing to-do item by sending a PUT request to the API.
 * The to-do item contains a title, due date, category and workload.
 *
 * @param id - The unique identifier of the to-do item to update.
 * @param todo - The new values for the to-do item.
 * @returns {Promise<boolean>} True if the update succeeded, otherwise false.
 */
export const updateTodo = async (id: number, todo: {
    title: string;
    dueDate: string | null;
    category: string;
    workload: number;
    }): Promise<boolean> => {
    const token = localStorage.getItem("token");

    if (!token) {
        console.error("no token in localStorage");
        return false;
    }

    try {
        const response = await fetch(`${env.VITE_API_BASE_URL}/api/todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(todo),
        });

        if (response.ok) {
            console.log('To-Do updated successfully!');
            return true;
        } else {
            console.error('Error updating To-Do:', response.status);
            return false;
        }
    } catch (error) {
        console.error(error, "Oops, something went wrong.");
        return false;
    }
};

/**
 * Deletes a to-do item by sending a DELETE request to the API.
 *
 * @param id - The unique identifier of the to-do item to delete.
 * @returns {Promise<boolean>} True if the deletion succeeded, otherwise false.
 */
export const deleteTodo = async (id: number): Promise<boolean> => {
    const token = localStorage.getItem("token");

    if (!token) {
        console.error("no token in localStorage");
        return false;
    }

    try {
        const response = await fetch(`${env.VITE_API_BASE_URL}/api/todos/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                "Authorization": `Bearer ${token}`
            },
        });

        if (response.ok) {
            console.log('To-Do deleted successfully!');
            return true;
        } else {
            console.error('Error deleting To-Do:', response.status);
            return false;
        }
    } catch (error) {
        console.error(error, "Oops, something went wrong.");
        return false;
    }
};





/**
 * Asynchronous function to mark a to-do item as done by its ID.
 * It sends a PUT request to the corresponding API endpoint and removes the to-do item
 * from the state upon successful completion.
 *
 * @param {number} id - The unique identifier of the to-do item to be marked as done.
 * @param setTodos todos to be set
 * @param setToDotchi linked todotchi
 * @param triggerHappyFace todotchi smiles when to-do is checked
 * @returns {Promise<void>} A promise that resolves when the operation is complete.
 * @throws Will log an error message to the console if the API request fails.
 */
export const handleDone = async (
    id: number,
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>,
    setToDotchi: React.Dispatch<React.SetStateAction<ToDotchi | undefined>>,
    triggerHappyFace: () => void
) => {
    const token = localStorage.getItem("token");

    if (!token) {
        console.error("no token in localStorage");
        return;
    }

    console.log("id marked as done: ", id);
    try {
        await fetch(`${env.VITE_API_BASE_URL}/api/todos/${id}/done`, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json',
                "Authorization": `Bearer ${token}`
            },
        });

        triggerHappyFace();

        setTodos(prev => prev.filter(todo => todo.id !== id));
        const updatedToDotchi = await fetchToDotchiFromAPI();
        if (updatedToDotchi) {
            setToDotchi(prev => ({ ...prev, ...updatedToDotchi }));
        }
    } catch (error) {
        console.error("Error updating todos:", error);
    }
};
