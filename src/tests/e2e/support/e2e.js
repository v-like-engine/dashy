// Cypress E2E support file

// Import commands
import './commands';

// Global before hook
before(() => {
  // Clear local storage and cookies before all tests
  cy.clearLocalStorage();
  cy.clearCookies();
});

// Global beforeEach hook
beforeEach(() => {
  // Reset application state before each test
  cy.clearLocalStorage();
  cy.clearCookies();
});

// Global error handler
Cypress.on('uncaught:exception', (err, runnable) => {
  // Return false to prevent Cypress from failing the test
  // on uncaught exceptions (customize as needed)
  console.error('Uncaught exception:', err);
  return false;
});
