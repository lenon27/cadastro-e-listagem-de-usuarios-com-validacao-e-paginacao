## Gerenciamento de Usuários - Angular

Projeto desenvolvido como teste técnico com foco em boas práticas, organização de código e funcionalidades modernas do Angular.

---

## Funcionalidades

- ✅ Cadastro de usuários
- ✅ Listagem de usuários
- ✅ Remoção de usuários
- ✅ Paginação da lista
- ✅ Validação de formulário:
  - Nome obrigatório (mínimo 3 caracteres)
  - E-mail válido
  - CPF no formato `000.000.000-00`
  - Telefone no formato `(00) 00000-0000`
- ✅ Interface responsiva
- ✅ Separação de responsabilidades (inspirado em Nx Monorepo)

---

## Estrutura do Projeto

O projeto foi organizado seguindo o conceito de modularização:


### 📁 feature-users
Responsável pela página principal da funcionalidade.

### 📁 data-access-users
Responsável pelos dados e regras de negócio (service e model).

### 📁 ui
Componentes visuais reutilizáveis (formulário e lista).

---

## Tecnologias utilizadas

- Angular (Standalone Components)
- TypeScript
- Angular Signals
- Reactive Forms
- CSS

---

## Como rodar o projeto

### 1. Clonar o repositório

git clone https://github.com/seu-usuario/angular-users.git

### 2. Acessar a pasta do projeto
cd angular-users

### 3. Instalar as dependências
npm install

### 4. Rodar o projeto
ng serve

### 5. Acessar no navegador
http://localhost:4200

### Decisões técnicas
Organização (inspirado em Nx Monorepo)

### O projeto foi estruturado separando responsabilidades em:

feature → fluxo principal da funcionalidade
data-access → acesso e manipulação de dados
ui → componentes visuais

## Essa abordagem facilita manutenção, escalabilidade e reutilização.

 Angular Signals

## Foi utilizado signal() para gerenciar o estado dos usuários de forma simples e reativa.

 Paginação

## A listagem foi implementada com:

controle de página atual
total de páginas
slice dos dados para exibição
Validação de formulário

## Utilizado Reactive Forms com validações:

Validators.required
Validators.email
Validators.pattern
 Melhorias em relação ao protótipo
Interface mais organizada
Feedback visual de erros
Layout responsivo
Separação em componentes reutilizáveis
Paginação da listagem
Código mais modular e escalável

## Conclusão

O projeto foi desenvolvido com foco em:

clareza de código
boas práticas
organização por responsabilidade
facilidade de manutenção

Autor: Desenvolvido por Lenon Moralli Lacerda