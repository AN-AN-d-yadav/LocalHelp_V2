
const API_BASE_URL = "http://127.0.0.1:8000/api";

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
        Authorization: `Bearer ${token}`
      }
    });
  };

  let response = await makeRequest(accessToken);

  if (response.status === 401) {
    try {
      accessToken = await refreshAccessToken();
      response = await makeRequest(accessToken);
    } catch (error) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");

      window.location.href = "/login";

      throw error;
    }
  }

  return response;
}
