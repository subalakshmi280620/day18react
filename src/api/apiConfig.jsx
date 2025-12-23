import axios from "axios";
 
// Base URL
axios.defaults.baseURL = "https://jsonplaceholder.typicode.com";
 
// Common Headers
axios.defaults.headers.common["Content-Type"] = "application/json";
axios.defaults.headers.common["Authorization"] = "Bearer token123";
 
// Request Interceptor
axios.interceptors.request.use(
  (config) => {
    console.log(" Request Sent:", config.url);
    return config;
  },
  (error) => Promise.reject(error)
);
 
// Response Interceptor
axios.interceptors.response.use(
  (response) => {
    console.log(" Response Received:", response.status);
    return response;
  },
  (error) => {
    console.error(" Response Error:", error);
    return Promise.reject(error);
  }
);
 
const controller = new AbortController();

axios.get("/users", {
  signal: controller.signal
});

controller.abort(); // cancel request

axios.interceptors.response.use(null, async error => {
  if (!error.config._retry) {
    error.config._retry = true;
    return axios(error.config);
  }
  return Promise.reject(error);
});


async function fetchUsers() {
  try {
    const res = await axios.get("/users");
    setUsers(res.data);
  } catch (error) {
    setError("Failed to load users");
  } finally {
    setLoading(false);
  }
}

export default axios;