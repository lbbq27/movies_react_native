import axios from "axios";

export const moviesApi  = axios.create({
    baseURL: process.env.EXPO_PUBLIC_MOVIES_DB_URL,
    params: {
        api_key: process.env.EXPO_PUBLIC_MOVIES_DB_KEY,
        language: 'en-US',
    },

})