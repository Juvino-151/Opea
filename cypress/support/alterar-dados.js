
function gerarNumeroTelefoneBR() {
  const ddd = ['11', '21', '31', '51', '85', '62'];
  const dddAleatorio = ddd[Math.floor(Math.random() * ddd.length)];
  const numeroAleatorio = Math.floor(100000000 + Math.random() * 900000000);
  return `(${dddAleatorio}) ${numeroAleatorio.toString().substring(0, 5)}-${numeroAleatorio.toString().substring(5, 9)}`;
}

Cypress.Commands.add('fluxodadoalterardados', () => {
  cy.contains('Crie sua conta').should('be.visible');
  cy.log('Tela de cadastro acesso ok'); 
  cy.get('.secondary-button').click(); 
  cy.get('#username').type('sodoheg628@aravites.com'); 
  cy.get('#password').type('Testes@2025'); 
  cy.get('#kc-login').click(); 
  cy.contains('Bem-vindo').should('be.visible');
  cy.log('Tela Meu Perfil ok');

  // Navega para edição e altera o nome
  cy.get('.ecosystem > :nth-child(1)').click();
  const timestamp = new Date().getTime();
  const nomeDinamico = `Luciana_${timestamp}`; 
  cy.log(`Nome gerado para alteração: ${nomeDinamico}`);
  cy.get(':nth-child(2) > :nth-child(1) > .form-control').clear().type(nomeDinamico);

  // Altera o campo de telefone com um número dinâmico
  const numeroTelefone = gerarNumeroTelefoneBR();
  cy.log(`Telefone gerado para alteração: ${numeroTelefone}`);
  cy.get('.mb-4 > :nth-child(1) > .form-control').clear().type(numeroTelefone);
  
  // Salva as alterações
  cy.get('.modal-footer > .d-flex > .btn').click();
  cy.contains('Usuário editado com sucesso').should('be.visible');
  cy.log('Mensagem de sucesso ok');
  cy.reload();

  // Valida as alterações pós-reload
  cy.get(':nth-child(2) > .account-profile_info-input').contains(nomeDinamico);
  cy.get(':nth-child(4) > .account-profile_info-input').contains(numeroTelefone); 
  cy.log('Dados do usuário alterados com sucesso e validados pós-reload.');
});