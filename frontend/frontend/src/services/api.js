
const API_BASE_URL = "http://127.0.0.1:8000/api";

// Stores the ongoing refresh request so multiple API calls
// can share one token refresh instead of creating duplicates.
let refreshPromise = null;

async function refreshAccessToken() {
  const refreshToken = localStorage.getItem("refreshToken");

  if (!refreshToken) {
    throw new Error("Session expired");
  }

  const response = await fetch(
    `${API_BASE_URL}/accounts/token/refresh/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        refresh: refreshToken
      })
    }
  );

  if (!response.ok) {
    throw new Error("Unable to refresh token");
  }

  const data = await response.json();

  localStorage.setItem("accessToken", data.access);

  return data.access;
}

export async function apiFetch(endpoint, options = {}) {
  let accessToken = localStorage.getItem("accessToken");

  const makeRequest = (token) => {
    return fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        ...options.headers,
        ...(token && { Authorization: `Bearer ${token}` })
      }
    });
  };

  let response;

  try {
    response = await makeRequest(accessToken);

    if (response.status === 401) {
      try {
        // Reuse an ongoing refresh request if another API call
        // has already started refreshing the access token.
        if (!refreshPromise) {
          refreshPromise = refreshAccessToken();
        }

        accessToken = await refreshPromise;
        response = await makeRequest(accessToken);

      } catch (error) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");

        window.location.href = "/login";

        throw error;

      } finally {
        refreshPromise = null;
      }
    }

    return response;

  } catch (error) {
    // Preserve authentication errors instead of showing network errors.
    if (error.message === "Session expired" ||
        error.message === "Unable to refresh token") {
      throw error;
    }

    // Fetch throws when the server cannot be reached or the network fails.
    throw new Error(
      "Unable to connect to server. Please check your connection and try again."
    );
  }
}
