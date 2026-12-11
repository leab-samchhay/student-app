import apiClient from "../api/apiClient";

export const authService =  {

    // 1. Register: matches AuthController::Register
    register: async (userData) => {
        const response = await apiClient.post("/register", userData);

        const { token, user } = response.data;
        if (token) {
            sessionStorage.setItem("token", token);
        }
        if (user) {
            sessionStorage.setItem("user", JSON.stringify(user));
        }

        return response.data;
    },

    // 2. Login: matches AuthController::login
    login: async (credentials) => {
        const response = await apiClient.post("/login", credentials);

        const { token, user } = response.data;
        if (token) {
            sessionStorage.setItem("token", token);
        }
        if (user) {
            sessionStorage.setItem("user", JSON.stringify(user));
        }

        return response.data;
    },

    // 3. Get Current User: matches AuthController::me
    me: async () => {
        const response = await apiClient.get("/user");
        
        if (response.data) {
            sessionStorage.setItem("user", JSON.stringify(response.data));
        }

        return response.data;
    },

    // 4. Logout: matches AuthController::logout
    logout: async () => {
        try {
            const response = await apiClient.post("/logout");
            return response.data;
        } finally {
            sessionStorage.removeItem("token");
            sessionStorage.removeItem("user");
        }
    },

    // Helpers
    isAuthenticated: () => Boolean(sessionStorage.getItem("token")),

    getStoredUser: () => {
        const user = sessionStorage.getItem("user");
        return user ? JSON.parse(user) : null;
    },
};



