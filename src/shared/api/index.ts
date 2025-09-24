import axios from 'axios'

export const $api = axios.create({
  withCredentials: true,
  baseURL: process.env.NEXT_PUBLIC_API_URL
})

$api.interceptors.response.use(
  (response) => {
    // If the response is successful, simply return it
    return response;
  },
  (error) => {
    // Check if the error has a response and if its status is 403
    if (error.response && error.response.status === 403) {
      //console.log('403 Forbidden error detected!');
      // Perform actions specific to a 403 error, e.g.:
      // - Redirect to a login page or an unauthorized access page
      // - Display a user-friendly error message
      // - Log out the user if the 403 indicates an expired session/token
      // Example: Redirecting to a home page or login page
      // window.location.href = '/login'; // Or use a router's navigate function
      localStorage.removeItem('role');
    }
    // Re-throw the error so subsequent .catch blocks can handle it
    return Promise.reject(error);
  }
);

$api.interceptors.request.use((config) => {
  //config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
  return config
})

$api.interceptors.response.use((config) => {
  //config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
  return config
})