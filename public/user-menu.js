import getSession from './session.js';

const session = getSession();

if (!session?.token) {
  window.location.replace('login.html');
}

const userMenuBtn = document.getElementById('user-menu-btn');
const userMenu = document.getElementById('user-menu');
const signOutBtn = userMenu.lastElementChild.querySelector('button');

userMenuBtn.querySelector('span').textContent = session?.user?.username ?? 'Anonymous';

userMenuBtn.addEventListener('click', (e) => {
  if (userMenuBtn.classList.contains('menu-open')) {
    userMenuBtn.classList.remove('menu-open');
    userMenu.classList.remove('menu-open');
  } else {
    userMenuBtn.classList.add('menu-open');
    userMenu.classList.add('menu-open');
  }
});

signOutBtn.addEventListener('click', () => {
  localStorage.removeItem('session');
  window.location.replace('login.html');
});
