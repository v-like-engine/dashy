describe('E2E: Complete Onboarding Flow', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should complete full user onboarding journey', () => {
    const timestamp = Date.now();
    const testEmail = `test${timestamp}@example.com`;

    // Step 1: Registration
    cy.contains('Get Started').click();
    cy.register('Test User', testEmail, 'SecurePass123!');

    // Step 2: Verify login redirect
    cy.url().should('include', '/workspace');
    cy.contains('Welcome').should('be.visible');

    // Step 3: Create first workspace
    cy.createWorkspace('My First Dashboard');
    cy.get('[data-testid="grid-canvas"]').should('be.visible');

    // Step 4: Add first block (evaluation circle)
    cy.createEvaluationCircle({
      sectors: [
        { name: 'Math', color: '#FF6384' },
        { name: 'Physics', color: '#36A2EB' },
        { name: 'Chemistry', color: '#FFCE56' }
      ]
    });

    // Step 5: Verify block is on canvas
    cy.get('[data-testid="evaluation-circle-block"]').should('be.visible');

    // Step 6: Save workspace
    cy.saveProject('My First Project');
    cy.contains('Saved successfully').should('be.visible');

    // Step 7: Logout
    cy.get('[data-testid="user-menu"]').click();
    cy.get('[data-testid="logout-button"]').click();

    // Step 8: Login again
    cy.login(testEmail, 'SecurePass123!');

    // Step 9: Verify workspace is restored
    cy.get('[data-testid="evaluation-circle-block"]').should('be.visible');
  });

  it('should guide new user through tutorial', () => {
    cy.register('Tutorial User', 'tutorial@example.com', 'Pass123!');

    // Tutorial should auto-start for new users
    cy.get('[data-testid="tutorial-overlay"]').should('be.visible');

    // Step through tutorial
    cy.get('[data-testid="tutorial-next"]').click();
    cy.contains('Grid System').should('be.visible');

    cy.get('[data-testid="tutorial-next"]').click();
    cy.contains('Add Blocks').should('be.visible');

    cy.get('[data-testid="tutorial-next"]').click();
    cy.contains('Evaluation Circles').should('be.visible');

    cy.get('[data-testid="tutorial-finish"]').click();
    cy.get('[data-testid="tutorial-overlay"]').should('not.exist');
  });

  it('should handle registration validation errors', () => {
    cy.contains('Get Started').click();

    // Try registering with invalid email
    cy.get('[data-testid="email-input"]').type('invalid-email');
    cy.get('[data-testid="password-input"]').type('pass');
    cy.get('[data-testid="register-button"]').click();

    cy.contains('Invalid email').should('be.visible');
    cy.contains('Password too short').should('be.visible');
  });
});
