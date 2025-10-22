import apiClient from "./apiClient";


export const addNewUser = async (data) => {
    return await apiClient.post("/api/users", data);
}


export const loginUser = async (data) => {
    return await apiClient.post("/api/users/login", data);
}

export const updateUserScore = async (userId, score) => {
  return await apiClient.patch(`/api/users/${userId}/score`, { score });
};
