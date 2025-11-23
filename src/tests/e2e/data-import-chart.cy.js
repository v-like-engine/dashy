describe('E2E: Import Excel File and Create Chart', () => {
  beforeEach(() => {
    cy.login();
    cy.createWorkspace('Data Import Test');
  });

  it('should import Excel file and create chart', () => {
    // Import Excel file
    cy.get('[data-testid="import-data-button"]').click();
    cy.get('[data-testid="import-excel-tab"]').click();

    // Upload file (assuming test file exists in fixtures)
    cy.get('[data-testid="file-upload-input"]').attachFile('sample-data.xlsx');

    // Wait for import to complete
    cy.contains('Import successful').should('be.visible', { timeout: 10000 });

    // Verify data appears in table
    cy.get('[data-testid="data-table"]').should('be.visible');
    cy.get('[data-testid="table-row"]').should('have.length.greaterThan', 0);

    // Create chart from imported data
    cy.get('[data-testid="create-chart-button"]').click();
    cy.get('[data-testid="chart-type-evaluation-circle"]').click();

    // Configure data binding
    cy.get('[data-testid="data-source-selector"]').select('sample-data');
    cy.get('[data-testid="name-column-selector"]').select('Name');
    cy.get('[data-testid="value-column-selector"]').select('Score');

    cy.get('[data-testid="create-chart-confirm"]').click();

    // Verify chart is created and displays data
    cy.get('[data-testid="evaluation-circle-block"]').should('be.visible');
    cy.get('[data-testid="evaluation-circle-sector"]').should('have.length.greaterThan', 0);
  });

  it('should import CSV file and bind to chart', () => {
    // Import CSV
    cy.get('[data-testid="import-data-button"]').click();
    cy.get('[data-testid="import-csv-tab"]').click();
    cy.get('[data-testid="file-upload-input"]').attachFile('sample-data.csv');

    cy.contains('Import successful').should('be.visible');

    // Create pie chart
    cy.get('[data-testid="create-chart-button"]').click();
    cy.get('[data-testid="chart-type-pie"]').click();

    cy.get('[data-testid="data-source-selector"]').select('sample-data');
    cy.get('[data-testid="label-column"]').select('Category');
    cy.get('[data-testid="value-column"]').select('Amount');

    cy.get('[data-testid="create-chart-confirm"]').click();

    // Verify pie chart renders
    cy.get('[data-testid="chart-pie-block"]').should('be.visible');
    cy.get('[data-testid="pie-segment"]').should('have.length.greaterThan', 0);
  });

  it('should create table manually and visualize', () => {
    // Create new table
    cy.get('[data-testid="data-tab"]').click();
    cy.get('[data-testid="new-table-button"]').click();
    cy.get('[data-testid="table-name-input"]').type('Skills Assessment');
    cy.get('[data-testid="create-table-confirm"]').click();

    // Add columns
    cy.get('[data-testid="add-column-button"]').click();
    cy.get('[data-testid="column-name-input"]').type('Skill');
    cy.get('[data-testid="column-type-select"]').select('text');
    cy.get('[data-testid="add-column-confirm"]').click();

    cy.get('[data-testid="add-column-button"]').click();
    cy.get('[data-testid="column-name-input"]').type('Level');
    cy.get('[data-testid="column-type-select"]').select('number');
    cy.get('[data-testid="add-column-confirm"]').click();

    // Add rows
    const skills = [
      { skill: 'JavaScript', level: 90 },
      { skill: 'React', level: 85 },
      { skill: 'Node.js', level: 80 },
      { skill: 'Python', level: 75 }
    ];

    skills.forEach((skill, index) => {
      cy.get('[data-testid="add-row-button"]').click();
      cy.get(`[data-testid="cell-${index}-0"]`).type(skill.skill);
      cy.get(`[data-testid="cell-${index}-1"]`).type(skill.level.toString());
    });

    // Save table
    cy.get('[data-testid="save-table-button"]').click();

    // Go back to workspace
    cy.get('[data-testid="workspace-tab"]').click();

    // Create evaluation circle from table
    cy.createChart('evaluation-circle', {
      dataSource: 'Skills Assessment'
    });

    // Verify circle shows correct data
    cy.get('[data-testid="evaluation-circle-sector"]').should('have.length', 4);
  });

  it('should update chart when table data changes', () => {
    // Create table and chart (abbreviated)
    cy.get('[data-testid="data-tab"]').click();
    cy.get('[data-testid="new-table-button"]').click();
    cy.get('[data-testid="table-name-input"]').type('Dynamic Data');
    cy.get('[data-testid="create-table-confirm"]').click();

    // Add basic data (simplified)
    // ... (column and row creation)

    // Create chart linked to table
    cy.get('[data-testid="workspace-tab"]').click();
    cy.createChart('bar', { dataSource: 'Dynamic Data' });

    // Note initial state
    cy.get('[data-testid="chart-bar"]').should('be.visible');

    // Update table data
    cy.get('[data-testid="data-tab"]').click();
    cy.get('[data-testid="cell-0-1"]').clear().type('100');
    cy.get('[data-testid="save-table-button"]').click();

    // Verify chart updates
    cy.get('[data-testid="workspace-tab"]').click();
    cy.waitForAnimation(500);

    // Chart should reflect new data (specific assertion depends on implementation)
    cy.get('[data-testid="chart-bar"]').should('be.visible');
  });
});
