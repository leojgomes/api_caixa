# api_caixa
# 📄 API de Transações

Esta API permite o gerenciamento de transações financeiras, incluindo o registro de entradas e saídas, bem como a visualização do saldo atual.

## 🚀 Tecnologias utilizadas

- Node.js
- Express
- PostgreSQL (ou outro banco de dados, dependendo da sua stack)
- JavaScript

## 📌 Instalação

```bash
git clone https://github.com/seu-usuario/seu-projeto.git
cd seu-projeto
npm install
npm start
🌐 Endpoints da API
✅ Retorna todas as transações
Retorna todas as transações registradas, tanto de entrada quanto de saída.

http
Copiar
Editar
GET /transacao
Exemplo de requisição:

bash
Copiar
Editar
GET http://localhost:3000/transacao
Resposta esperada:

json
Copiar
Editar
[
  {
    "id": 1,
    "tipo": "entrada",
    "valor": 100.0,
    "descricao": "Salário"
  },
  {
    "id": 2,
    "tipo": "saida",
    "valor": 50.0,
    "descricao": "Supermercado"
  }
]
💰 Retorna o saldo total
Retorna a soma total de entradas e saídas, além do saldo final.

http
Copiar
Editar
GET /transacao/saldo
Exemplo de requisição:

bash
Copiar
Editar
GET http://localhost:3000/transacao/saldo
Resposta esperada:

json
Copiar
Editar
{
  "entrada": 100.0,
  "saida": 50.0,
  "saldo": 50.0
}
➕ Cadastrar nova transação
Adiciona uma nova transação, que pode ser de entrada ou saída.

http
Copiar
Editar
POST /transacao
Exemplo de requisição:

bash
Copiar
Editar
POST http://localhost:3000/transacao
Content-Type: application/json
Corpo da requisição (JSON):

json
Copiar
Editar
{
  "tipo": "entrada",
  "valor": 200.0,
  "descricao": "Freelance"
}
Resposta esperada:

json
Copiar
Editar
{
  "id": 3,
  "tipo": "entrada",
  "valor": 200.0,
  "descricao": "Freelance"
}
🛠️ Observações
Certifique-se de que a API esteja rodando em http://localhost:3000.

O tipo da transação deve ser obrigatoriamente entrada ou saida.

Todos os valores devem ser positivos.
