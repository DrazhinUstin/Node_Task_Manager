function getSession() {
  return localStorage.getItem('session') && JSON.parse(localStorage.getItem('session'));
}

export default getSession;
