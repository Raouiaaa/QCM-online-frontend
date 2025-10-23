import apiClient from "./apiClient";

export const fetchQuizzes = () => apiClient.get("/api/quizzes");   
export const fetchQuizById = (id) => apiClient.get(`/api/quizzes/${id}`);   
export const submitResult = (quizId, score) => apiClient.post("/api/results", { quizId, score }); 
