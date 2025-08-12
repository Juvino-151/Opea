# Cypress Project Opea


Cenário 1: Cadastro de novo usuário com dados válidos

Cenário: Cadastro de usuário com sucesso

Dado que o usuário esteja na página de "Crie sua conta"

Quando preenche o formulário com dados válidos
| Nome | CPF | E-mail | Telefone | Empresa | Senha | Confirme a Senha |


E clicar no botão "Cadastre-se"

Então uma mensagem de sucesso "Usuário cadastrado" é exibida

E uma mensagem de instrução "Precisamos que você confirme o seu e-mail para ativar a conta." é exibida

===========================================================================================
Cenário 2: Login com usuário já cadastrado e confirmado

Cenário: Login com usuário válido após confirmação de e-mail

Dado que o usuário esteja cadastrado e com e-mail confirmado no sistema

E esteja na página "Entre na sua conta"

Quando preencher os dados com meu e-mail e senha válidos

E clicar no botão "Entrar"

Então é redirecionado para a página principal do seu cadastro

E os dados do seu Pefil são exibidos 

=============================================================================================
Cenário 3: Visualização do perfil de um usuário
Dado que o usuário está logado

E esta na página de perfil

Quando verifica os dados na tela

Então o nome, email  e celular são exibidos

================================================================================================
Update (Atualizar)

Cenário 4: Atualização de nome e número de usuário com sucesso
Dado que o usuário  está logado na tela de Perfil

E clica no botão Editar

Quando altera o "Nome"

E número

E clica no botão "Salvar"

Então uma mensagem de sucesso "Usuário editado com sucesso!" é exibida

E o usuário efetuar o refresh da tela

E o nome e número exibido na página de perfil é alterado conforme informado

================================================================================================

