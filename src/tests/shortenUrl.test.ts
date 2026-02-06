/**
 * @jest-environment node
 */

import axios from "axios";
import { shortenUrl } from "../utils/shortenUrl";

// Unit test for the shortenUrl utility, focusing on API interaction and response handling.

jest.mock("axios");

describe("shortenUrl", () => {
  it("calls the URL shortener API and returns the response", async () => {
    const postMock = jest.fn().mockResolvedValue({
      status: 201,
      data: {
        alias: "111111",
        _links: {
          self: "https://example.com",
          short: "https://shortened/111111",
        },
      },
    });

    jest.spyOn(axios, "create").mockReturnValue({
      post: postMock,
    } as any);

    const response = await shortenUrl("https://example.com");

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: "https://url-shortener-server.onrender.com",
    });

    expect(postMock).toHaveBeenCalledWith(
      "/api/alias",
      { url: "https://example.com" },
      { timeout: 4000 },
    );

    expect(response.status).toBe(201);
    expect(response.data.alias).toBe("111111");
  });
});
