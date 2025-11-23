describe('E2E: Save and Reload Project', () => {
  const projectName = 'Test Project ' + Date.now();

  it('should save complete project and reload successfully', () => {
    cy.login();
    cy.createWorkspace('Persistence Test');

    // Create a complex workspace
    cy.createEvaluationCircle({
      sectors: [
        { name: 'Math', color: '#FF6384' },
        { name: 'Science', color: '#36A2EB' },
        { name: 'English', color: '#FFCE56' },
        { name: 'History', color: '#4BC0C0' }
      ]
    });

    // Position the circle
    cy.get('[data-testid="evaluation-circle-block"]').first()
      .drag('[data-testid="grid-canvas"]', { x: 200, y: 200 });

    // Add description to first sector
    cy.get('[data-testid="evaluation-circle-sector-0"]').click();
    cy.get('[data-testid="description-textarea"]').type('Mathematics description');
    cy.get('[data-testid="description-save"]').click();

    // Add a chart
    cy.createChart('line', { title: 'Growth Chart' });

    // Add a text block
    cy.addBlock('text');
    cy.get('[data-testid="text-block"]').first().type('Important notes here');

    // Switch to dark theme
    cy.toggleTheme();
    cy.waitForAnimation(500);

    // Save project
    cy.get('[data-testid="file-menu"]').click();
    cy.get('[data-testid="save-project"]').click();
    cy.get('[data-testid="project-name-input"]').type(projectName);
    cy.get('[data-testid="save-confirm"]').click();

    cy.contains('Project saved').should('be.visible');

    // Get current state for verification
    let blockCount, circlePosition, theme;

    cy.get('[data-testid^="block-"]').then($blocks => {
      blockCount = $blocks.length;
    });

    cy.get('[data-testid="evaluation-circle-block"]').first().then($circle => {
      circlePosition = {
        x: $circle.position().left,
        y: $circle.position().top
      };
    });

    cy.get('body').then($body => {
      theme = $body.attr('data-theme');
    });

    // Navigate away
    cy.get('[data-testid="file-menu"]').click();
    cy.get('[data-testid="new-workspace"]').click();
    cy.get('[data-testid="confirm-new"]').click();

    // Verify workspace is cleared
    cy.get('[data-testid^="block-"]').should('have.length', 0);

    // Load saved project
    cy.get('[data-testid="file-menu"]').click();
    cy.get('[data-testid="load-project"]').click();
    cy.contains(projectName).click();
    cy.get('[data-testid="load-confirm"]').click();

    // Wait for load
    cy.contains('Project loaded').should('be.visible');

    // Verify everything is restored
    cy.get('[data-testid^="block-"]').should('have.length', blockCount);
    cy.get('[data-testid="evaluation-circle-block"]').should('be.visible');
    cy.get('[data-testid="chart-line-block"]').should('be.visible');
    cy.get('[data-testid="text-block"]').should('be.visible');

    // Verify evaluation circle configuration
    cy.get('[data-testid="evaluation-circle-sector"]').should('have.length', 4);

    // Verify sector description
    cy.get('[data-testid="evaluation-circle-sector-0"]').click();
    cy.get('[data-testid="description-textarea"]')
      .should('contain.value', 'Mathematics description');
    cy.get('[data-testid="description-close"]').click();

    // Verify theme
    cy.get('body').should('have.attr', 'data-theme', theme);

    // Verify text block content
    cy.get('[data-testid="text-block"]').first()
      .should('contain', 'Important notes here');
  });

  it('should handle autosave', () => {
    cy.login();
    cy.createWorkspace('Autosave Test');

    // Enable autosave
    cy.get('[data-testid="settings-menu"]').click();
    cy.get('[data-testid="autosave-toggle"]').check();
    cy.get('[data-testid="autosave-interval"]').select('1'); // 1 minute
    cy.get('[data-testid="settings-close"]').click();

    // Make changes
    cy.createEvaluationCircle({ sectors: [{ name: 'Test' }] });

    // Wait for autosave
    cy.wait(65000); // Wait for autosave (1 min + buffer)

    cy.contains('Auto-saved').should('be.visible');
  });

  it('should export and import project file', () => {
    cy.login();
    cy.createWorkspace('Export Import Test');

    cy.createEvaluationCircle({
      sectors: [{ name: 'Test Sector' }]
    });

    // Export project file
    cy.get('[data-testid="file-menu"]').click();
    cy.get('[data-testid="export-project-file"]').click();

    const fileName = 'test-project.dashy';
    cy.get('[data-testid="export-filename"]').type(fileName);
    cy.get('[data-testid="export-confirm"]').click();

    cy.readFile(`cypress/downloads/${fileName}`, { timeout: 10000 })
      .should('exist');

    // Create new workspace
    cy.get('[data-testid="file-menu"]').click();
    cy.get('[data-testid="new-workspace"]').click();
    cy.get('[data-testid="confirm-new"]').click();

    // Import project file
    cy.get('[data-testid="file-menu"]').click();
    cy.get('[data-testid="import-project-file"]').click();
    cy.get('[data-testid="file-upload"]').attachFile(fileName);

    // Verify imported
    cy.contains('Project imported').should('be.visible');
    cy.get('[data-testid="evaluation-circle-block"]').should('be.visible');
  });
});
