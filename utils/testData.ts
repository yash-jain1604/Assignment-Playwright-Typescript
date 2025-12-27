export const TEST_DATA = {
  SEARCH_PRODUCT: 'Dress',
  PRODUCT_QUANTITY: 2,
  CHECKOUT_USER: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '1234567890',
    address: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'United States',
  },
  PAYMENT_DETAILS: {
    cardName: 'John Doe',
    cardNumber: '4111111111111111',
    cvv: '123',
    expiryMonth: '12',
    expiryYear: '25',
  },
  ORDER_COMMENT: 'Please deliver within 3 days',
};

export const SELECTORS = {
  HOME: {
    SEARCH_INPUT: 'input[placeholder="Search"]',
    SEARCH_BUTTON: 'button[type="submit"]',
    ADD_TO_CART: 'button:has-text("Add to cart")',
  },
  PRODUCT: {
    NAME: 'h2',
    PRICE: 'span span',
    QUANTITY: '#quantity',
  },
  CART: {
    CHECKOUT_BUTTON: 'a:has-text("Proceed To Checkout")',
    ITEM_ROW: 'table tbody tr',
  },
};

export const URLs = {
  BASE_URL: 'https://www.automationexercise.com/',
  HOME: '',
  PRODUCTS: '/products',
  CART: '/view_cart',
  LOGIN: '/login',
};
