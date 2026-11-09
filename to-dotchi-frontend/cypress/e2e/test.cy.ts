describe('Smoke test', () => {
  it('show the login page', () => {
    cy.visit('/login')
    cy.contains('Welcome to To-Dotchi')
  })
})