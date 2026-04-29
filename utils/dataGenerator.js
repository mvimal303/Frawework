/**
 * Data Generator using Faker.js
 * Generate realistic test data dynamically
 */
import { faker } from '@faker-js/faker';

/**
 * Generate a random user object
 * @returns {object} User object with name, email, and password
 */
export function generateUser() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: faker.internet.password({ length: 12, memorable: false }),
    phone: faker.phone.number(),
  };
}

/**
 * Generate multiple random users
 * @param {number} count - Number of users to generate
 * @returns {Array} Array of user objects
 */
export function generateUsers(count = 5) {
  return Array.from({ length: count }, () => generateUser());
}

/**
 * Generate a random product object
 * @returns {object} Product object
 */
export function generateProduct() {
  return {
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: parseFloat(faker.commerce.price()),
    category: faker.commerce.department(),
    sku: faker.string.alphaNumeric(10),
  };
}

/**
 * Generate multiple random products
 * @param {number} count - Number of products to generate
 * @returns {Array} Array of product objects
 */
export function generateProducts(count = 10) {
  return Array.from({ length: count }, () => generateProduct());
}

/**
 * Generate a random address object
 * @returns {object} Address object
 */
export function generateAddress() {
  return {
    street: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    country: faker.location.country(),
  };
}

/**
 * Generate random order data
 * @returns {object} Order object
 */
export function generateOrder() {
  return {
    orderId: faker.string.uuid(),
    customerId: faker.number.int({ min: 1, max: 10000 }),
    orderDate: faker.date.past(),
    totalAmount: parseFloat(faker.commerce.price()),
    status: faker.helpers.arrayElement(['pending', 'processing', 'shipped', 'delivered']),
    items: generateProducts(faker.number.int({ min: 1, max: 5 })),
  };
}

/**
 * Generate multiple random orders
 * @param {number} count - Number of orders to generate
 * @returns {Array} Array of order objects
 */
export function generateOrders(count = 5) {
  return Array.from({ length: count }, () => generateOrder());
}

/**
 * Generate a random blog post
 * @returns {object} Blog post object
 */
export function generateBlogPost() {
  return {
    title: faker.lorem.sentence(),
    content: faker.lorem.paragraphs(3),
    author: faker.person.fullName(),
    publishDate: faker.date.past(),
    tags: faker.helpers.multiple(() => faker.word.noun(), { count: 5 }),
  };
}

/**
 * Generate a valid credit card number
 * @returns {object} Credit card object
 */
export function generateCreditCard() {
  return {
    cardNumber: faker.finance.creditCardNumber(),
    cardholderName: faker.person.fullName(),
    expiryMonth: faker.number.int({ min: 1, max: 12 }),
    expiryYear: faker.number.int({ min: new Date().getFullYear(), max: new Date().getFullYear() + 10 }),
    cvv: faker.number.int({ min: 100, max: 999 }).toString(),
  };
}

/**
 * Generate a random company
 * @returns {object} Company object
 */
export function generateCompany() {
  return {
    name: faker.company.name(),
    catchPhrase: faker.company.catchPhrase(),
    industry: faker.company.industry(),
    website: faker.internet.domainName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
  };
}

/**
 * Generate a random comment
 * @returns {object} Comment object
 */
export function generateComment() {
  return {
    commentId: faker.string.uuid(),
    author: faker.person.fullName(),
    email: faker.internet.email(),
    text: faker.lorem.paragraph(),
    createdAt: faker.date.past(),
    rating: faker.number.int({ min: 1, max: 5 }),
  };
}

/**
 * Generate test data for a specific scenario
 * @param {string} scenario - Type of data to generate
 * @param {number} count - Count of items (if applicable)
 * @returns {object|Array} Generated data
 */
export function generateTestData(scenario, count = 1) {
  const scenarios = {
    user: () => generateUser(),
    users: () => generateUsers(count),
    product: () => generateProduct(),
    products: () => generateProducts(count),
    address: () => generateAddress(),
    order: () => generateOrder(),
    orders: () => generateOrders(count),
    blog: () => generateBlogPost(),
    creditCard: () => generateCreditCard(),
    company: () => generateCompany(),
    comment: () => generateComment(),
    comments: () => Array.from({ length: count }, () => generateComment()),
  };

  return scenarios[scenario] ? scenarios[scenario]() : null;
}
