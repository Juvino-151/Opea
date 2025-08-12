

  Cypress.Commands.add('fluxoprincipalcadastro', () => {
    cy.contains('Crie sua conta').should('be.visible');
    cy.log('Tela de cadastro acesso ok'); 
    cy.get(':nth-child(1) > .form-control').type('Gonçalves Opea');
    cy.get(':nth-child(3) > :nth-child(2) > .form-control').type('80281057001'); 
    cy.get(':nth-child(3) > .form-control').type('emaillficti@fic.com.br'); 
    cy.get(':nth-child(4) > .form-control').type('11901234567'); 
    cy.get(':nth-child(5) > .form-control').type('Empresa Fic');
    cy.get(':nth-child(1) > .position-relative > .form-control').type("Parateste@123");
    cy.get(':nth-child(2) > .position-relative > .form-control').type("Parateste@123");
    cy.get('.vue-btn').click();
    cy.contains('Precisamos que você confirme o seu e-mail para ativar a conta. Enviamos uma mensagem com as instruções para o e-mail informado.').should('be.visible');
    cy.log('Usuário cadastrado, email de confirmação enviado!'); 
    
    });

  
