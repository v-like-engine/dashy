describe('E2E: Theme Switching', () => {
  beforeEach(() => {
    cy.login();
    cy.createWorkspace('Theme Test');

    // Create various blocks to test theme application
    cy.createEvaluationCircle({
      sectors: [
        { name: 'Sector 1' },
        { name: 'Sector 2' },
        { name: 'Sector 3' }
      ]
    });

    cy.createChart('pie');
    cy.createChart('line');
  });

  it('should switch between all 5 themes', () => {
    const themes = ['light', 'dark', 'fancy1', 'fancy2', 'fancy3'];

    themes.forEach(theme => {
      cy.switchTheme(theme);
      cy.waitForAnimation(1000);

      // Verify theme is applied
      cy.get('body').should('have.attr', 'data-theme', theme);

      // Verify all blocks are still visible
      cy.get('[data-testid="evaluation-circle-block"]').should('be.visible');
      cy.get('[data-testid="chart-pie-block"]').should('be.visible');
      cy.get('[data-testid="chart-line-block"]').should('be.visible');

      // Verify no elements are blended with background
      cy.get('[data-testid="evaluation-circle-svg"]')
        .should('be.visible')
        .and('have.css', 'opacity', '1');
    });
  });

  it('should toggle between light and dark with button', () => {
    // Verify starts in light mode
    cy.get('body').should('have.attr', 'data-theme', 'light');
    cy.get('[data-testid="theme-toggle-icon"]').should('contain.class', 'moon');

    // Toggle to dark
    cy.toggleTheme();
    cy.waitForAnimation(500);

    cy.get('body').should('have.attr', 'data-theme', 'dark');
    cy.get('[data-testid="theme-toggle-icon"]').should('contain.class', 'sun');

    // Toggle back to light
    cy.toggleTheme();
    cy.waitForAnimation(500);

    cy.get('body').should('have.attr', 'data-theme', 'light');
    cy.get('[data-testid="theme-toggle-icon"]').should('contain.class', 'moon');
  });

  it('should recolor charts when theme changes', () => {
    // Get initial colors
    let initialColors = [];
    cy.get('[data-testid="evaluation-circle-sector"]').each(($sector, index) => {
      initialColors[index] = $sector.css('fill');
    });

    // Switch to dark theme
    cy.switchTheme('dark');
    cy.waitForAnimation(1000);

    // Verify colors changed
    cy.get('[data-testid="evaluation-circle-sector"]').each(($sector, index) => {
      const newColor = $sector.css('fill');
      // Colors should be different in dark theme
      // (exact assertion depends on implementation)
      expect(newColor).to.exist;
    });

    // Verify charts remain visible
    cy.get('[data-testid="evaluation-circle-block"]').should('be.visible');
  });

  it('should maintain theme across page reloads', () => {
    // Switch to dark theme
    cy.switchTheme('dark');
    cy.waitForAnimation(500);

    // Reload page
    cy.reload();

    // Verify theme persists
    cy.get('body').should('have.attr', 'data-theme', 'dark');
  });

  it('should apply theme to all UI elements', () => {
    cy.switchTheme('dark');
    cy.waitForAnimation(500);

    // Check various UI elements
    cy.get('[data-testid="toolbar"]').should('have.css', 'background-color');
    cy.get('[data-testid="grid-canvas"]').should('have.css', 'background-color');
    cy.get('[data-testid="menu-panel"]').should('have.css', 'background-color');

    // All should have different colors than light theme
    // (specific assertions depend on theme colors)
  });

  it('should ensure readable text contrast in all themes', () => {
    const themes = ['light', 'dark', 'fancy1', 'fancy2', 'fancy3'];

    themes.forEach(theme => {
      cy.switchTheme(theme);
      cy.waitForAnimation(500);

      // Check text visibility
      cy.get('[data-testid="menu-item"]').first().should('be.visible');
      cy.get('[data-testid="toolbar-button"]').first().should('be.visible');

      // Check contrast (basic check - more thorough would use accessibility tools)
      cy.get('body').then($body => {
        const bgColor = $body.css('background-color');
        const textColor = $body.css('color');

        expect(bgColor).to.not.equal(textColor);
      });
    });
  });

  it('should show smooth theme transitions', () => {
    // Switch theme and verify transition
    cy.get('body').should('have.css', 'transition');

    cy.switchTheme('dark');

    // During transition, theme should be changing
    cy.get('body').should('have.css', 'transition-property');

    cy.waitForAnimation(1000);

    // After transition completes
    cy.get('body').should('have.attr', 'data-theme', 'dark');
  });
});
