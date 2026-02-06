import axios, { AxiosInstance } from "axios";

export const shortenUrl = async (url: string) => {
  const baseURL = "https://url-shortener-server.onrender.com";

  const client: AxiosInstance = axios.create({
    baseURL,
  });

  return await client.post("/api/alias", { url }, { timeout: 4000 });
};
