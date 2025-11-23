describe('E2E: Export as PDF and PNG', () => {
  beforeEach(() => {
    cy.login();
    cy.createWorkspace('Export Test Workspace');

    // Create a complete dashboard for export
    cy.createEvaluationCircle({
      sectors: [
        { name: 'Sales', color: '#FF6384' },
        { name: 'Marketing', color: '#36A2EB' },
        { name: 'Development', color: '#FFCE56' }
      ]
    });

    cy.createChart('pie', { title: 'Revenue' });
  });

  it('should export workspace as PDF', () => {
    // Open export menu
    cy.get('[data-testid="export-menu-button"]').click();
    cy.get('[data-testid="export-pdf-option"]').click();

    // Configure PDF export
    cy.get('[data-testid="pdf-quality-select"]').select('high');
    cy.get('[data-testid="pdf-include-all-blocks"]').check();

    // Start export
    cy.get('[data-testid="export-confirm-button"]').click();

    // Wait for export to complete
    cy.contains('Exporting', { timeout: 2000 }).should('be.visible');
    cy.contains('Export successful', { timeout: 15000 }).should('be.visible');

    // Verify download initiated (file should be in downloads)
    cy.readFile('cypress/downloads/workspace-export.pdf', { timeout: 10000 })
      .should('exist');
  });

  it('should export workspace as PNG', () => {
    // Open export menu
    cy.get('[data-testid="export-menu-button"]').click();
    cy.get('[data-testid="export-png-option"]').click();

    // Configure PNG export
    cy.get('[data-testid="png-resolution-select"]').select('2x');
    cy.get('[data-testid="png-transparent-bg"]').uncheck();

    // Start export
    cy.get('[data-testid="export-confirm-button"]').click();

    // Wait for export
    cy.contains('Export successful', { timeout: 15000 }).should('be.visible');

    // Verify PNG was created
    cy.readFile('cypress/downloads/workspace-export.png', { timeout: 10000 })
      .should('exist');
  });

  it('should export with custom dimensions', () => {
    cy.get('[data-testid="export-menu-button"]').click();
    cy.get('[data-testid="export-png-option"]').click();

    // Set custom dimensions
    cy.get('[data-testid="custom-dimensions-checkbox"]').check();
    cy.get('[data-testid="width-input"]').clear().type('1920');
    cy.get('[data-testid="height-input"]').clear().type('1080');

    cy.get('[data-testid="export-confirm-button"]').click();

    cy.contains('Export successful', { timeout: 15000 }).should('be.visible');
  });

  it('should export selected area only', () => {
    // Select area for export
    cy.get('[data-testid="export-menu-button"]').click();
    cy.get('[data-testid="export-area-select"]').check();

    // Draw selection box (simulate drag)
    cy.get('[data-testid="grid-canvas"]')
      .trigger('mousedown', { clientX: 50, clientY: 50 })
      .trigger('mousemove', { clientX: 500, clientY: 500 })
      .trigger('mouseup');

    // Export selection
    cy.get('[data-testid="export-pdf-option"]').click();
    cy.get('[data-testid="export-confirm-button"]').click();

    cy.contains('Export successful', { timeout: 15000 }).should('be.visible');
  });

  it('should handle export errors gracefully', () => {
    // Create intentionally problematic export scenario
    cy.get('[data-testid="export-menu-button"]').click();
    cy.get('[data-testid="export-png-option"]').click();

    // Set invalid dimensions
    cy.get('[data-testid="custom-dimensions-checkbox"]').check();
    cy.get('[data-testid="width-input"]').clear().type('0');

    cy.get('[data-testid="export-confirm-button"]').click();

    // Should show error message
    cy.contains('Invalid dimensions').should('be.visible');

    // Should allow retry
    cy.get('[data-testid="width-input"]').clear().type('1920');
    cy.get('[data-testid="export-confirm-button"]').click();

    cy.contains('Export successful', { timeout: 15000 }).should('be.visible');
  });
});
