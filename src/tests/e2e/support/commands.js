// Custom Cypress commands for Dashy application

/**
 * Login command
 */
Cypress.Commands.add('login', (email = 'test@example.com', password = 'password123') => {
  cy.visit('/login');
  cy.get('[data-testid="email-input"]').type(email);
  cy.get('[data-testid="password-input"]').type(password);
  cy.get('[data-testid="login-button"]').click();
  cy.url().should('include', '/workspace');
});

/**
 * Register new user command
 */
Cypress.Commands.add('register', (name, email, password) => {
  cy.visit('/register');
  cy.get('[data-testid="name-input"]').type(name);
  cy.get('[data-testid="email-input"]').type(email);
  cy.get('[data-testid="password-input"]').type(password);
  cy.get('[data-testid="confirm-password-input"]').type(password);
  cy.get('[data-testid="register-button"]').click();
});

/**
 * Create workspace command
 */
Cypress.Commands.add('createWorkspace', (name = 'Test Workspace') => {
  cy.get('[data-testid="new-workspace-button"]').click();
  cy.get('[data-testid="workspace-name-input"]').type(name);
  cy.get('[data-testid="create-workspace-confirm"]').click();
});

/**
 * Add block to workspace command
 */
Cypress.Commands.add('addBlock', (blockType) => {
  cy.get(`[data-testid="block-palette-${blockType}"]`).drag('[data-testid="grid-canvas"]');
});

/**
 * Import file command
 */
Cypress.Commands.add('importFile', (fileName, fileType = 'xlsx') => {
  cy.get('[data-testid="import-button"]').click();
  cy.get('[data-testid="file-upload"]').attachFile(fileName);
  cy.get('[data-testid="import-confirm"]').click();
});

/**
 * Switch theme command
 */
Cypress.Commands.add('switchTheme', (themeName) => {
  cy.get('[data-testid="theme-selector"]').click();
  cy.get(`[data-testid="theme-${themeName}"]`).click();
});

/**
 * Toggle light/dark theme command
 */
Cypress.Commands.add('toggleTheme', () => {
  cy.get('[data-testid="theme-toggle-button"]').click();
});

/**
 * Wait for animation to complete
 */
Cypress.Commands.add('waitForAnimation', (duration = 1000) => {
  cy.wait(duration);
});

/**
 * Export workspace command
 */
Cypress.Commands.add('exportWorkspace', (format = 'pdf') => {
  cy.get('[data-testid="export-button"]').click();
  cy.get(`[data-testid="export-format-${format}"]`).click();
  cy.get('[data-testid="export-confirm"]').click();
});

/**
 * Save project command
 */
Cypress.Commands.add('saveProject', (projectName = 'Test Project') => {
  cy.get('[data-testid="save-button"]').click();
  cy.get('[data-testid="project-name-input"]').clear().type(projectName);
  cy.get('[data-testid="save-confirm"]').click();
});

/**
 * Create evaluation circle command
 */
Cypress.Commands.add('createEvaluationCircle', (config = {}) => {
  cy.addBlock('evaluation-circle');
  cy.get('[data-testid="evaluation-circle-block"]').first().click();

  if (config.sectors) {
    config.sectors.forEach((sector, index) => {
      if (index > 0) cy.get('[data-testid="add-sector-button"]').click();
      cy.get(`[data-testid="sector-${index}-name"]`).type(sector.name);
      if (sector.color) {
        cy.get(`[data-testid="sector-${index}-color"]`).invoke('val', sector.color).trigger('change');
      }
    });
  }

  cy.get('[data-testid="config-save"]').click();
});

/**
 * Create chart command
 */
Cypress.Commands.add('createChart', (chartType, config = {}) => {
  cy.addBlock(`chart-${chartType}`);
  cy.get(`[data-testid="chart-${chartType}-block"]`).first().click();

  // Configure chart based on config object
  if (config.dataSource) {
    cy.get('[data-testid="data-source-selector"]').select(config.dataSource);
  }

  cy.get('[data-testid="config-save"]').click();
});
