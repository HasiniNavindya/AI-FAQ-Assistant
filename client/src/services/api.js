import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const askQuestion = (question) =>
  API.post("/faq/ask", { question });

export const getHistory = () =>
  API.get("/faq/history");
