import axios from 'axios';

const BASE_URL = 'https://api.rainmaker.espressif.com/v1';

// Register new user
export const register = async (userName, email, password) => {
    try {
        const response = await axios.post(`${BASE_URL}/user`, {
            user_name: email,
            password: password,
            name: userName,
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

// Login user
export const login = async (email, password) => {
    try {
        const response = await axios.post(`${BASE_URL}/login`, {
            user_name: email,
            password: password,
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

// Get user nodes with details
export const getNodes = async (token) => {
    try {
        const response = await axios.get(`${BASE_URL}/user/nodes?node_details=true`, {
            headers: {
                Authorization: `${token}`,
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

// Get node parameters
export const getParams = async (nodeId, token) => {
    try {
        const response = await axios.get(`${BASE_URL}/user/nodes/params?node_id=${nodeId}`, {
            headers: {
                Authorization: `${token}`,
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

// Set a single parameter
export const setParam = async (nodeId, paramName, value, token) => {
    try {
        const response = await axios.put(
            `${BASE_URL}/user/nodes/params`,
            {
                [nodeId]: {
                    [paramName]: value,
                },
            },
            {
                headers: {
                    Authorization: `${token}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        throw error;
    }
};

// Get node status
export const getNodeStatus = async (nodeId, token) => {
    try {
        const response = await axios.get(`${BASE_URL}/user/nodes/status?node_id=${nodeId}`, {
            headers: {
                Authorization: `${token}`,
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

// Update multiple parameters at once
export const updateParams = async (nodeId, params, token) => {
    try {
        const response = await axios.put(
            `${BASE_URL}/user/nodes/params`,
            {
                [nodeId]: params,
            },
            {
                headers: {
                    Authorization: `${token}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        throw error;
    }
};
