import axios from "axios";

const API = axios.create({
  baseURL: "https://sandbox.mockerito.com/ecommerce/api",
  headers: { "Content-Type": "application/json" },
});

export default API;
