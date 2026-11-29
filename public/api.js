import getSession from './session.js';

const api = axios.create({ baseURL: '/api/v1' });

const protectedRoutes = ['/tasks', '/auth/user'];

api.interceptors.request.use(function (config) {
  const isRouteProtected = protectedRoutes.some((route) => config.url.startsWith(route));
  if (isRouteProtected) {
    const session = getSession();
    config.headers.set('Authorization', `Bearer ${session?.token}`);
  }
  return config;
});

api.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    if (error.response?.status === 401) {
      localStorage.removeItem('session');
      window.location.replace('login.html');
    }
    throw error;
  },
);

export default api;
