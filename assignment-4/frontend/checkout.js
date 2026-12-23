// checkout.html: regex validation, then POST the order to the API (login required).
const form = document.getElementById('checkoutForm');
const summaryEl = document.getElementById('checkoutSummary');
const confirmation = document.getElementById('confirmation');
let placed = false;

// ----- login requirement -----
const user = Auth.getUser();
const loggedIn = !!(user && Auth.getToken());
if (!loggedIn) {
  document.getElementById('loginNotice').hidden = false;
} else {
  const nameInput = form.elements.fullname;
  const emailInput = form.elements.email;
  if (nameInput && !nameInput.value) nameInput.value = user.name;
  if (emailInput && !emailInput.value) emailInput.value = user.email;
}

const rules = {
  fullname: {
    re: /^[A-Za-z][A-Za-z .'-]{2,49}$/,
    msg: 'Enter your full name using letters only (3–50 characters).'
  },
  email: {
    re: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,
    msg: 'Enter a valid email address, e.g. name@example.com.'
  },
  phone: {
    re: /^03\d{2}-?\d{7}$/,
    msg: 'Use the format 03XX-XXXXXXX, e.g. 0300-1234567.'
  },
  address: {
    re: /^(?=.*[A-Za-z])[A-Za-z0-9\s,.#\/-]{10,100}$/,
    msg: 'Enter your full address (10–100 characters), e.g. House 1, Street 2, Lahore.'
  }
};

function validateField(input) {
  const rule = rules[input.name];
  const value = input.value.trim();
  const ok = rule.re.test(value);
  const msg = input.closest('.field').querySelector('.msg');

  input.classList.toggle('invalid', !ok);
  input.classList.toggle('valid', ok);
  input.setAttribute('aria-invalid', String(!ok));
  msg.textContent = ok ? '' : (value === '' ? 'This field is required.' : rule.msg);
  return ok;
}

const inputs = [...form.querySelectorAll('input[name]')];

inputs.forEach(input => {
  // show errors only after the user has left the field once, then validate live
  input.addEventListener('blur', () => { input.dataset.touched = 'true'; validateField(input); });
  input.addEventListener('input', () => { if (input.dataset.touched) validateField(input); });
});

function renderSummary() {
  if (placed) return;
  const items = Cart.items();
  summaryEl.innerHTML = items.length
    ? `<h2>Your order</h2>
       <ul>${items.map(i => `<li><span>${i.name} × ${i.qty}</span><span>Rs. ${i.price * i.qty}</span></li>`).join('')}</ul>
       <p class="summary-row total"><span>Total</span><span>Rs. ${Cart.total()}</span></p>`
    : `<h2>Your order</h2><p>Your cart is empty. <a href="index.html#menu">Add something from the menu.</a></p>`;
}

form.addEventListener('submit', async e => {
  e.preventDefault(); // always stop the native submit; we decide below
  const formError = document.getElementById('formError');
  formError.textContent = '';

  const results = inputs.map(input => { input.dataset.touched = 'true'; return validateField(input); });

  if (results.includes(false)) {
    inputs[results.indexOf(false)].focus();
    formError.textContent = 'Please fix the highlighted fields before placing your order.';
    return;
  }
  if (Cart.count() === 0) {
    formError.textContent = 'Your cart is empty. Add something from the menu first.';
    return;
  }
  if (!Auth.getToken()) {
    location.href = 'login.html?next=checkout.html';
    return;
  }

  const customer = Object.fromEntries(inputs.map(i => [i.name, i.value.trim()]));
  const body = {
    customer,
    items: Cart.items().map(i => ({ productId: i.id, qty: i.qty }))
  };

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const order = await apiFetch('/api/orders', { method: 'POST', body: JSON.stringify(body) });
    console.log('Order created:', order);

    placed = true;
    Cart.clear();
    form.closest('.checkout-layout').hidden = true;
    document.getElementById('loginNotice').hidden = true;
    confirmation.hidden = false;
    document.getElementById('confirmName').textContent = customer.fullname;
    document.getElementById('confirmOrder').textContent = String(order.orderId).slice(-6).toUpperCase();
    document.getElementById('confirmTotal').textContent = order.total;
  } catch (err) {
    if (err.status === 401) {
      Auth.clear();
      location.href = 'login.html?next=checkout.html';
      return;
    }
    formError.textContent = err.message;
    button.disabled = false;
  }
});

Cart.onChange(renderSummary);
renderSummary();
