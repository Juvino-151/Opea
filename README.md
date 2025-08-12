# Cypress Project Opea

Este projeto contém testes automatizados, referente ao site da empresa OPEA, são eles
Cadastro de um novo usuário, alteração, validação de dados e usuário já cadastrado, utilizando Cypress com a linguagem javascript.
Para a melhor visualização dos fluxos validados, os separei em quatro arquivos:
- validacaocadastro.spec.cy.js (Fluxo de cadastro de um mnovo usuário);
- Validaralterardados.cy.js (Fluxo para alterar informações do usuário);
- Validardadousuario.cy.js (Fluxo para validar as informações do perfil do usuário existente);
- Validarusuariojacadastrado (Fluxo para validar usuário já cadastrado);

## Estrutura do Projeto

- `cypress/`
  - `e2e/`: Contém os arquivos de testes.
  - `screenshots/`: Contém as arquivos .png capturados caso ocorra uma falha ao executar o scripts determinados. (Pasta somente é exibida seguindo as informações contidas abaixo em ## Observações:)
  - `support/`: Contém comandos e configurações customizadas.
  - `video/`: Contém as arquivos .mp4 capturados ao executar o scripts determinados.(Pasta somente é exibida seguindo as informações contidas abaixo em ## Observações:)
  - `node_modules/`: contém todas as dependências necessárias para o projeto, gerenciadas pelo npm ou yarn. Essas dependências incluem bibliotecas e módulos essenciais para o funcionamento e execução do código.
- `cypress.json`: Arquivo de configuração do Cypress.
- `package-lock.json`: Gestão de dependências do projeto.
- `package.json`: Gerenciamento de dependências do projeto.

## Pré-requisitos

- Visual Studio instalado

- Node.js instalado (versão >= 12) - Instalação é efetuada diretamente pelo site,
 comandos para instalar no projeto: - node -v npm -v

- npm ou yarn instalado - npm install ou yarn install 
 
- Cypress instalado - npm install cypress --save-dev

- Extensão NPM-Scripts instalada (Visual studio).Para que os scripts sejam executados com sucesso, após instalar a extensão.
 - Clique com o botão direito do mouse sobre o painel `NPM SCRIPTS`;
 - Selecione a primeira opção `NPM SCRIPTS` caso a segunda opção esteja selecionada desabilte-a.


## Observações:

- Para maior agilidade, no `EXPLORADOR` no painel `NPM SCRIPTS`  contém scripts  onde é possível ao clicar no botão player (que é exibido ao passar o cursor em cima de cada script), iniciar o comando conforme desejado:

- test - cypress run : Exibe no modo headless, ou seja, sem uma interface gráfica. Ao executa-lo  além do  relatório dos resultados da automação, caso ocorra alguma falha  o cypress cria um arquivo png onde é possível visualizar na pasta Screenshots e um arquivo .mp4 na pasta videos com a performance de cada fluxo. (caso deseje executar em linha de comando execute `npm run test`)

- cypress open : Exibe a interface gráfica do Cypress, permite que visualize e interaja com os testes de maneira interativa. (caso deseje executar em linha de comando execute `npm run open`)

- cy: (escolha seu navegador) video: Exibe no modo headless e com uma interface visual, além de gravar um arquivo .mp4 dos fluxos, que podem ser visualizados ao final da execução na pasta videos.
(caso deseje executar em linha de comando execute `npm run cy:chromevideo`, `npm run cy:electronvideo` ou `npm run cy:edgevideo`)

- Para cadastrar novos usuários na pasta support, arquivo global-cadastro.js altere os seguintes dados conforme desejado e que não seja um usuário já cadastrado:

cy.get(':nth-child(1) > .form-control').type('nome desejado');
    cy.get(':nth-child(3) > :nth-child(2) > .form-control').type('cpf desejado'); 
    cy.get(':nth-child(3) > .form-control').type('email desejado'); 
    cy.get(':nth-child(4) > .form-control').type('telefone desejado'); 
    cy.get(':nth-child(5) > .form-control').type('empresa desejada');
    cy.get(':nth-child(1) > .position-relative > .form-control').type("senha desejada");
    cy.get(':nth-child(2) > .position-relative > .form-control').type("senha informada anteriormente no campo acima");
    Após acesse o email enviado ao e-mail informado no cadastro e confirme.

## Atenção
O Código não possui o ciclo DELETE pois em todo site não foi encontrado funcionalidades com tais ações

## Criar arquivo screenshots
- Exemplo: Execute a automação de cadastro de usuário duas vezes e não altere os dados.

 **Clone o repositório:**

1. **Obtenha a URL do Repositório**:
   - Acesse a página do repositório no GitHub.
   - Clique no botão verde "Code".
   - Copie a URL HTTPS ou SSH.

2. **Clone o Repositório**:
   - Abra o terminal.
   - Use o comando `git clone` seguido da URL copiada.

   Usando HTTPS:
  
   git clone https://github.com/Juvino-151/Opea