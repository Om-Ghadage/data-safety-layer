import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3001/data",
  headers: {
    "x-api-key": "test-key-123",
  },
});