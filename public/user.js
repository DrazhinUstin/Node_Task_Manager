import api from './api.js';
import getSession from './session.js';

const session = getSession();

if (!session?.token) {
  window.location.replace('login.html');
}

const form = document.querySelector('form');
const formSubmitBtn = form.querySelector('.btn');
const formErrorDOM = form.nextElementSibling;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  formSubmitBtn.disabled = true;
  formErrorDOM.textContent = '';
  const formData = new FormData(e.currentTarget);
  const values = Object.fromEntries(formData.entries());
  try {
    const { data } = await api.post('/auth/user', values);
    localStorage.setItem('session', JSON.stringify(data));
    window.location.replace('index.html');
  } catch (error) {
    console.error(error);
    formErrorDOM.textContent = error.response.data.message;
  }
  formSubmitBtn.disabled = false;
});

displayUser();

async function displayUser() {
  try {
    const response = await api.get('/auth/user');

    const { username, email } = response.data.user;

    form.elements['username'].value = username;
    form.elements['email'].value = email;
  } catch (error) {
    console.error(error);
    formErrorDOM.textContent = error.response.data.message;
  }
}
