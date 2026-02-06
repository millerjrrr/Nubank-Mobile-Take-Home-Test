import axios, { AxiosInstance } from "axios";

export const shortenUrl = async (url: string) => {
  const baseURL = "https://url-shortener-server.onrender.com";

  const client: AxiosInstance = axios.create({
    baseURL,
  });

  const { data } = await client.post("/api/alias", { url });

  console.log(data);
};
