// 1. Export Base URL
export const BASEURL = "http://localhost:8080/";

// 2. Export API Call
export const callApi = (method, url, data, callback) => {
  const headers = {
    "Content-Type": "application/json",
    "Accept": "text/plain",
  };

  const config = {
    method: method,
    headers: headers,
  };

  if (method !== "GET" && data) {
    config.body = data;
  }

  fetch(url, config)
    .then((response) => response.text())
    .then((responseText) => {
      console.log("Backend Response:", responseText);
      callback(responseText);
    })
    .catch((error) => {
      console.error("API Error:", error);
      callback("500::Connection Failed");
    });
};

// 3. Export Session Helper
export const setSession = (key, value, days) => {
  sessionStorage.setItem(key, value);
};