const cardsContainer = document.getElementById('cardsContainer');
const productForm = document.getElementById('productForm');
const loadingAlert = document.getElementById('loadingAlert');
const errorAlert = document.getElementById('errorAlert');
const loadSamplesBtn = document.getElementById('loadSamplesBtn');

const defaultImage = 'https://via.placeholder.com/600x350?text=Product+Image';

let products = [
  {
    id: crypto.randomUUID(),
    title: 'Wireless Headphones',
    description: 'Noise-cancelling over-ear headphones with 30-hour battery life.',
    price: 89.99,
    image: defaultImage,
  },
  {
    id: crypto.randomUUID(),
    title: 'Smart Fitness Band',
    description: 'Tracks heart rate, sleep quality, and daily activity with app sync.',
    price: 49.5,
    image: defaultImage,
  },
  {
    id: crypto.randomUUID(),
    title: 'Portable Bluetooth Speaker',
    description: 'Compact waterproof speaker with deep bass and 12-hour playback.',
    price: 65.0,
    image: defaultImage,
  },
];

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const renderProducts = () => {
  if (!products.length) {
    cardsContainer.innerHTML = `
      <div class="col-12">
        <div class="alert alert-secondary mb-0" role="alert">
          No products available. Add a new product using the form below.
        </div>
      </div>
    `;
    return;
  }

  cardsContainer.innerHTML = products
    .map(
      ({ id, title, description, price, image }) => `
        <div class="col">
          <article class="card h-100 shadow-sm border-0">
            <img src="${image}" class="card-img-top" alt="${title}" />
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                <h3 class="h5 card-title mb-0">${title}</h3>
                <span class="badge text-bg-success">${currency.format(price)}</span>
              </div>
              <p class="card-text text-secondary flex-grow-1">${description}</p>
              <div class="d-flex gap-2 mt-2">
                <button type="button" class="btn btn-primary btn-sm">View Details</button>
                <button type="button" class="btn btn-outline-danger btn-sm" data-delete-id="${id}">
                  Delete
                </button>
              </div>
            </div>
          </article>
        </div>
      `
    )
    .join('');
};

const setLoading = (isLoading) => {
  loadingAlert.classList.toggle('d-none', !isLoading);
  loadSamplesBtn.disabled = isLoading;
};

const showError = (message) => {
  if (!message) {
    errorAlert.classList.add('d-none');
    errorAlert.textContent = '';
    return;
  }

  errorAlert.textContent = message;
  errorAlert.classList.remove('d-none');
};

const createProductFromForm = () => {
  const title = document.getElementById('productName').value.trim();
  const rawPrice = document.getElementById('productPrice').value;
  const description = document.getElementById('productDescription').value.trim();
  const price = Number(rawPrice);

  return {
    id: crypto.randomUUID(),
    title,
    description,
    price,
    image: defaultImage,
  };
};

const fakeFetchProducts = async () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: crypto.randomUUID(),
          title: 'Mechanical Keyboard',
          description: 'RGB backlit keyboard with tactile switches for fast typing.',
          price: 72.25,
          image: defaultImage,
        },
        {
          id: crypto.randomUUID(),
          title: 'USB-C Docking Station',
          description: 'Expand your laptop with HDMI, USB 3.0, Ethernet, and card slots.',
          price: 99.0,
          image: defaultImage,
        },
      ]);
    }, 1000);
  });

productForm.addEventListener('submit', (event) => {
  event.preventDefault();
  showError('');

  const isValid = productForm.checkValidity();

  if (!isValid) {
    productForm.classList.add('was-validated');
    return;
  }

  const newProduct = createProductFromForm();

  products = [...products, { ...newProduct }];

  renderProducts();
  productForm.reset();
  productForm.classList.remove('was-validated');
});

cardsContainer.addEventListener('click', (event) => {
  const deleteButton = event.target.closest('[data-delete-id]');

  if (!deleteButton) return;

  const deleteId = deleteButton.getAttribute('data-delete-id');
  products = products.filter((product) => product.id !== deleteId);
  renderProducts();
});

loadSamplesBtn.addEventListener('click', async () => {
  showError('');
  setLoading(true);

  try {
    const fetchedProducts = await fakeFetchProducts();
    products = [...products, ...fetchedProducts];
    renderProducts();
  } catch (error) {
    showError('Could not load sample products. Please try again.');
    console.error(error);
  } finally {
    setLoading(false);
  }
});

renderProducts();
