const loginBox = document.getElementById('loginBox');
const addBox = document.getElementById('addBox');
const loginMsg = document.getElementById('loginMsg');
const addMsg = document.getElementById('addMsg');

let token = sessionStorage.getItem('token');   

function showCorrectBox() {
  loginBox.hidden = !!token;
  addBox.hidden = !token;
}
showCorrectBox();


document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: document.getElementById('username').value,
      password: document.getElementById('password').value
    })
  });
  const data = await res.json();

  if (res.ok) {
    token = data.token;
    sessionStorage.setItem('token', token);
    loginMsg.className = 'msg';
    e.target.reset();
    showCorrectBox();
  } else {
    loginMsg.textContent = data.message;
    loginMsg.className = 'msg err';
  }
});


document.getElementById('addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const res = await fetch('/api/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token
    },
    body: JSON.stringify({
      name: document.getElementById('wname').value,
      price: Number(document.getElementById('wprice').value),
      description: document.getElementById('wdesc').value,
      color: document.getElementById('wcolor').value
    })
  });
  const data = await res.json();

  if (res.ok) {
    addMsg.textContent = 'Watch added: ' + data.name;
    addMsg.className = 'msg ok';
    e.target.reset();
  } else if (res.status === 401 || res.status === 403) {
    token = null;
    sessionStorage.removeItem('token');
    showCorrectBox();
    loginMsg.textContent = 'Please login again.';
    loginMsg.className = 'msg err';
  } else {
    addMsg.textContent = data.message;
    addMsg.className = 'msg err';
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  token = null;
  sessionStorage.removeItem('token');
  showCorrectBox();
});