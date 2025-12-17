# 📊 Devices Dashboard – Front-end

Frontend desenvolvido em **React + TypeScript**, focado em **qualidade de código, UX e boas práticas**, criado como projeto de portfólio para vagas de **Desenvolvedor Júnior / Pleno**.

---

## 🚀 Tecnologias Utilizadas

* **React**
* **TypeScript**
* **Vite**
* **Tailwind CSS**
* **React Hook Form**
* **Zod**
* **Axios**

---

## ✨ Funcionalidades

### 🔐 Autenticação

* Login de usuário
* Proteção de rotas
* Persistência de sessão

### 📦 Gestão de Dispositivos (CRUD)

* Listagem de dispositivos
* Cadastro de novo dispositivo
* Edição de dispositivo
* Exclusão com confirmação

### 🧠 Experiência do Usuário (UX)

* Loading Skeleton na tabela
* Empty State quando não há dados
* Modal reutilizável
* Toast para feedback de ações

### ✅ Validações

* Validação de formulários com **Zod + React Hook Form**
* Exibição de erros por campo (inclusive erros vindos da API)

### ♿ Acessibilidade

* Navegação por teclado
* Foco visível
* Uso de atributos ARIA
* Modais acessíveis

---

## 🧩 Arquitetura do Projeto

```
src/
 ├─ components/
 │   ├─ Button/
 │   ├─ Input/
 │   ├─ Modal/
 │   ├─ Toast/
 │   ├─ ConfirmModal/
 │   ├─ TableSkeleton/
 │   └─ EmptyState/
 ├─ pages/
 │   ├─ Login/
 │   ├─ Dashboard/
 │   └─ Devices/
 ├─ services/
 │   ├─ api.ts
 │   └─ deviceService.ts
 ├─ routes/
 ├─ contexts/
 └─ App.tsx
```

---

## ▶️ Como rodar o projeto

### 1️⃣ Clonar o repositório

```bash
git clone <url-do-repositorio>
cd frontend
```

### 2️⃣ Instalar dependências

```bash
npm install
```

### 3️⃣ Rodar em ambiente de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em:

```
http://localhost:5173
```

---

## 🔌 Integração com Backend

Atualmente o projeto utiliza uma **API fake** para desenvolvimento.

O backend real será desenvolvido em:

* Node.js
* Express
* Prisma
* PostgreSQL
* JWT

---

## 📌 Próximos Passos

* Integração completa com backend real
* Autenticação JWT
* Paginação na listagem de dispositivos
* Testes automatizados

---

## 👨‍💻 Autor

**Francisco Severiano da Silveira Neto**
Desenvolvedor de Software

---

> Projeto desenvolvido com foco em boas práticas, organização e experiência do usuário, simulando um cenário real de aplicação corporativa.
