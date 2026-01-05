<h1>👤 Cadastro de Clientes – Angular</h1>
<br>

Aplicação desenvolvida em **Angular** com o objetivo de praticar conceitos fundamentais do framework, integração com APIs externas e operações básicas de CRUD.

O sistema permite o **cadastro, consulta, edição e exclusão de clientes**, utilizando formulários com validações, máscaras de input e filtros inteligentes de pesquisa.

---

## ⚡ Funcionalidades

### 📌 Cadastro de clientes
- Nome
- E-mail
- CPF (com máscara)
- Data de nascimento (com máscara)
- UF (carregada dinamicamente via API)
- Município (carregado via API conforme UF selecionada)

### 🔍 Consulta de clientes
- Listagem de todos os clientes cadastrados
- Filtro de pesquisa por nome
  - Busca inteligente por **trechos do nome**
- Edição de clientes existentes
- Exclusão de clientes

---

## ⚙️ Tecnologias utilizadas

- ``Angular``
- ``TypeScript``
- ``HTML / CSS``
- ``Angular Forms / Reactive Forms``
- ``Consumo de APIs REST (UF e Municípios)``
- ``Máscaras de input``

![Status do projeto](https://img.shields.io/badge/Status-Finalizado-Red)

---

## 🖥️ Como executar o projeto

### Pré-requisitos
- Node.js instalado
- Angular CLI instalada globalmente

```bash
npm install -g @angular/cli



