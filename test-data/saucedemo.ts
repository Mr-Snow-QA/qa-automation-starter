// Test data for SauceDemo, kept out of the tests so it can change in one place.
// The users and password are public demo values printed on https://www.saucedemo.com

export type User = { username: string; password: string };
export type CheckoutInfo = { firstName: string; lastName: string; postalCode: string };

const PASSWORD = 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password: PASSWORD },
  lockedOut: { username: 'locked_out_user', password: PASSWORD },
  problem: { username: 'problem_user', password: PASSWORD },
  performanceGlitch: { username: 'performance_glitch_user', password: PASSWORD },
} satisfies Record<string, User>;

export const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
};

export const checkoutInfo = {
  valid: { firstName: 'Qa', lastName: 'Tester', postalCode: '12345' },
  missingFirstName: { firstName: '', lastName: 'Tester', postalCode: '12345' },
} satisfies Record<string, CheckoutInfo>;

export const errors = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  mismatch: 'Epic sadface: Username and password do not match any user in this service',
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  firstNameRequired: 'Error: First Name is required',
};
