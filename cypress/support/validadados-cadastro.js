 Cypress.Commands.add('fluxodadosusuario', () => {
    cy.contains('Crie sua conta').should('be.visible');
    cy.log('Tela de cadastro acesso ok'); 
    cy.get('.secondary-button').click(); 
    cy.get('#username').type('vicarious.skunk.dmdg@rapidletter.net'); 
    cy.get('#password').type('Teste@2025'); 
    cy.get('#kc-login').click(); 
    cy.contains('Bem-vindo').should('be.visible');
    cy.log('Tela Meu Perfil ok');
    cy.contains('Pamela camargo').should('be.visible');
    cy.contains('vicarious.skunk.dmdg@rapidletter.net').should('be.visible');
    cy.contains('(11) 90123-4567').should('be.visible');
    cy.log('Dados do usuário ok');
    });

    
  Cypress.Commands.add('fluxousuariojacadastrado', () => {
    cy.contains('Crie sua conta').should('be.visible');
    cy.log('Tela de cadastro acesso ok'); 
    cy.get(':nth-child(1) > .form-control').type('Marcos Gomes');
    cy.get(':nth-child(3) > :nth-child(2) > .form-control').type('96932771047'); 
    cy.get(':nth-child(3) > .form-control').type('avaliacao_qa@opea.com.br'); 
    cy.get(':nth-child(4) > .form-control').type('11968452285'); 
    cy.get(':nth-child(5) > .form-control').type('Empresa Fic');
    cy.get(':nth-child(1) > .position-relative > .form-control').type("Parateste@123");
    cy.get(':nth-child(2) > .position-relative > .form-control').type("Parateste@123");
    cy.get('.vue-btn').click();
    cy.contains('Usuário já cadastrado com esse CPF').should('be.visible');
    cy.log('Usuário já está cadastrado com o CPF informado'); 
    
    });

    

    