import { API_URL } from "../lib/utils"

export const generateBreakfast = (ingredients) => {
    return fetch(`${API_URL}/generate-recipe`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ingredients})
    }).then(res => res.json())
}