// login.html and register.html
const form = document.getElementById('authForm');
const isRegister = form.dataset.mode === 'register';
const nextPage = new URLSearchParams(location.search).get('next') || 'index.html';
const formError = document.getElementById('formError');

const rules = {
  name: { re: /^[A-Za-z][A-Za-z .'-]{1,49}$/, msg: 'Enter your name using letters only (2–50 characters).' },
  email: { re: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/, msg: 'Enter a valid email address, e.g. name@example.com.' },
  password: { re: /^.{6,}$/, msg: 'Password must be at least 6 characters.' }
};

function validate(input) {
  const rule = rules[input.name];
  const value = input.name === 'password' ? input.value : input.value.trim();
  const ok = rule.re.test(value);
  const msg = input.closest('.field').querySelector('.msg');
  input.classList.toggle('invalid', !ok);
  input.classList.toggle('valid', ok);
  msg.textContent = ok ? '' : (value === '' ? 'This field is required.' : rule.msg);
  return ok;
}

const inputs = [...form.querySelectorAll('input[name]')];
inputs.forEach(input => {
  input.addEventListener('blur', () => { input.dataset.touched = 'true'; validate(input); });
  input.addEventListener('input', () => { if (input.dataset.touched) validate(input); });
});

form.addEventListener('submit', async e => {
  e.preventDefault();
  formError.textContent = '';
  const results = inputs.map(i => { i.dataset.touched = 'true'; return validate(i); });
  if (results.includes(false)) { inputs[results.indexOf(false)].focus(); return; }

  const body = Object.fromEntries(inputs.map(i => [i.name, i.name === 'password' ? i.value : i.value.trim()]));
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const data = await apiFetch(isRegister ? '/api/auth/register' : '/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(body)
    });
    Auth.setSession(data.token, data.user);
    location.href = nextPage;
  } catch (err) {
    formError.textContent = err.message;
    button.disabled = false;
  }
});

// keep the ?next= target when switching between login and register
const switchLink = document.getElementById('switchLink');
if (switchLink && location.search) switchLink.href += location.search;
