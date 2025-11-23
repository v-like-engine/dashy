describe('E2E: Workspace Management with Multiple Charts', () => {
  beforeEach(() => {
    cy.login();
  });

  it('should create workspace with multiple chart types', () => {
    cy.createWorkspace('Multi-Chart Dashboard');

    // Add evaluation circle
    cy.createEvaluationCircle({
      sectors: [
        { name: 'Sales', color: '#FF6384' },
        { name: 'Marketing', color: '#36A2EB' },
        { name: 'Development', color: '#FFCE56' },
        { name: 'Support', color: '#4BC0C0' }
      ]
    });

    // Position evaluation circle
    cy.get('[data-testid="evaluation-circle-block"]').first()
      .drag('[data-testid="grid-canvas"]', { x: 100, y: 100 });

    // Add pie chart
    cy.createChart('pie', {
      title: 'Revenue Distribution'
    });

    cy.get('[data-testid="chart-pie-block"]').first()
      .drag('[data-testid="grid-canvas"]', { x: 600, y: 100 });

    // Add line chart
    cy.createChart('line', {
      title: 'Growth Trend'
    });

    cy.get('[data-testid="chart-line-block"]').first()
      .drag('[data-testid="grid-canvas"]', { x: 100, y: 500 });

    // Add bar chart
    cy.createChart('bar', {
      title: 'Monthly Comparison'
    });

    cy.get('[data-testid="chart-bar-block"]').first()
      .drag('[data-testid="grid-canvas"]', { x: 600, y: 500 });

    // Verify all blocks are visible
    cy.get('[data-testid="evaluation-circle-block"]').should('have.length', 1);
    cy.get('[data-testid="chart-pie-block"]').should('have.length', 1);
    cy.get('[data-testid="chart-line-block"]').should('have.length', 1);
    cy.get('[data-testid="chart-bar-block"]').should('have.length', 1);

    // Save workspace
    cy.saveProject('Multi-Chart Dashboard');
    cy.contains('Saved successfully').should('be.visible');
  });

  it('should interact with evaluation circle', () => {
    cy.createWorkspace('Evaluation Circle Test');
    cy.createEvaluationCircle({
      sectors: [
        { name: 'Sector 1' },
        { name: 'Sector 2' },
        { name: 'Sector 3' }
      ]
    });

    // Test hover effect
    cy.get('[data-testid="evaluation-circle-sector-0"]')
      .trigger('mouseenter');
    cy.waitForAnimation(500);

    // Verify sector enlarges (check transform or scale)
    cy.get('[data-testid="evaluation-circle-sector-0"]')
      .should('have.css', 'transform')
      .and('not.equal', 'none');

    // Test click to open description
    cy.get('[data-testid="evaluation-circle-sector-0"]').click();
    cy.get('[data-testid="sector-description-modal"]').should('be.visible');

    // Edit description
    cy.get('[data-testid="description-textarea"]')
      .type('This is a test description for Sector 1');
    cy.get('[data-testid="description-save"]').click();

    // Verify modal closes
    cy.get('[data-testid="sector-description-modal"]').should('not.exist');
  });

  it('should add and remove sectors dynamically', () => {
    cy.createWorkspace('Dynamic Sectors Test');
    cy.createEvaluationCircle({
      sectors: [
        { name: 'Sector 1' },
        { name: 'Sector 2' },
        { name: 'Sector 3' }
      ]
    });

    // Count initial sectors
    cy.get('[data-testid^="evaluation-circle-sector-"]').should('have.length', 3);

    // Add a sector
    cy.get('[data-testid="evaluation-circle-block"]').first().click();
    cy.get('[data-testid="add-sector-button"]').click();

    cy.waitForAnimation(600); // Wait for animation

    // Verify 4 sectors now
    cy.get('[data-testid^="evaluation-circle-sector-"]').should('have.length', 4);

    // Remove a sector
    cy.get('[data-testid="remove-sector-button"]').click();

    cy.waitForAnimation(600); // Wait for animation

    // Verify back to 3 sectors
    cy.get('[data-testid^="evaluation-circle-sector-"]').should('have.length', 3);
  });

  it('should resize blocks and maintain content quality', () => {
    cy.createWorkspace('Resize Test');
    cy.createEvaluationCircle({
      sectors: [{ name: 'Test' }]
    });

    const block = cy.get('[data-testid="evaluation-circle-block"]').first();

    // Get initial size
    block.then($el => {
      const initialWidth = $el.width();

      // Resize block
      cy.get('[data-testid="resize-handle"]').first()
        .trigger('mousedown', { which: 1 })
        .trigger('mousemove', { clientX: 200, clientY: 200 })
        .trigger('mouseup');

      // Verify size changed
      cy.get('[data-testid="evaluation-circle-block"]').first()
        .should($newEl => {
          expect($newEl.width()).to.not.equal(initialWidth);
        });

      // Verify circle still renders properly
      cy.get('[data-testid="evaluation-circle-svg"]').should('be.visible');
    });
  });

  it('should delete blocks', () => {
    cy.createWorkspace('Delete Test');

    cy.createEvaluationCircle({ sectors: [{ name: 'Test 1' }] });
    cy.createEvaluationCircle({ sectors: [{ name: 'Test 2' }] });

    // Verify 2 blocks exist
    cy.get('[data-testid="evaluation-circle-block"]').should('have.length', 2);

    // Select and delete first block
    cy.get('[data-testid="evaluation-circle-block"]').first().click();
    cy.get('[data-testid="delete-block-button"]').click();
    cy.get('[data-testid="confirm-delete"]').click();

    // Verify only 1 block remains
    cy.get('[data-testid="evaluation-circle-block"]').should('have.length', 1);
  });
});
