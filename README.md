# 🧠 Todo App — Arquitetura e Engenharia de Software

## 📌 Visão Geral

Este projeto é uma aplicação de gerenciamento de tarefas (Todo App) construída com **Next.js (App Router)**, com foco em **arquitetura limpa, tipagem estrita com TypeScript e boas práticas de engenharia de software**.

Mais do que uma aplicação funcional, o objetivo principal é servir como um **exercício prático de design de sistemas frontend + backend integrados**, explorando decisões arquiteturais reais que aparecem em sistemas de produção.

---

## 🎯 Objetivos do Projeto

* Demonstrar separação clara de responsabilidades
* Aplicar princípios de Clean Architecture no frontend/backend
* Garantir consistência de domínio (multi-tenant)
* Implementar autenticação baseada em sessão (cookies)
* Explorar padrões modernos do Next.js (Server Actions, RSC)
* Aplicar tipagem rigorosa com TypeScript (`strict: true`)
* Trabalhar com UI reativa e otimista (optimistic UI)

---

## 🧱 Arquitetura Geral

O projeto segue uma abordagem inspirada em **Clean Architecture + Feature-based structure**:

```txt
UI → Actions → Services → Repositories → Database
```

### Camadas

| Camada       | Responsabilidade                            |
| ------------ | ------------------------------------------- |
| UI           | Interação com usuário                       |
| Actions      | Boundary do server (Next.js Server Actions) |
| Services     | Regras de negócio                           |
| Repositories | Acesso a dados                              |
| Infra        | Prisma, DB, observabilidade                 |

---

## 📂 Estrutura de Pastas

```txt
src/
  features/
    auth/
      actions/
      services/
      infra/
    todo/
      actions/
      services/
      components/
      infra/
  server/
    auth/
    db/
    rbac/
    observability/
  shared/
    hooks/
    components/
```

### 📌 Características da estrutura

* Organização por **feature**, não por tipo
* Cada feature é **verticalmente isolada**
* Infraestrutura compartilhada fica em `/server`
* Código reutilizável fica em `/shared`

---

## 🔐 Autenticação e Sessão

### ✔ Estratégia

* Sessão baseada em **cookie HTTP-only**
* Token gerado com `crypto.randomUUID()`
* Persistência no banco (session table)

### ✔ Resolução de contexto

A sessão resolve:

```ts
type Session = {
  userId: string;
  organizationId: string;
  role: "USER" | "ADMIN";
  user: {
    id: string;
    email: string;
  };
};
```

### ✔ Multi-tenant

O sistema utiliza:

```txt
User → Membership → Organization
```

* Todo usuário pertence a uma organização
* Membership define role e escopo

---

## 🏗️ Regras de Domínio (Importante)

Durante o desenvolvimento, foi identificado que:

> Um usuário sem `membership` representa um estado inválido do sistema.

### ✔ Decisão tomada

* Garantir criação de:

  * User
  * Organization
  * Membership

**em uma única transação**

---

## 🔄 Fluxo de Registro

```txt
registerAction
  → registerService
    → create user
    → create organization
    → create membership
  → createSessionCookie
```

### ✔ Padrão aplicado

* **Transaction Script**
* **Consistency Guarantee (ACID)**

---

## ⚙️ Server Actions

As Server Actions são usadas como **boundary entre UI e domínio**.

### ✔ Responsabilidades

* Validar input (Zod)
* Resolver sessão
* Delegar para services
* Capturar erros (Sentry)

---

## 🧠 Services (Regras de Negócio)

Os services encapsulam a lógica principal:

```txt
- autorização (RBAC)
- validações de domínio
- orquestração de repositórios
```

### ✔ Padrões utilizados

* **Decorator Pattern** (`withGuard`)
* **RBAC (Role-Based Access Control)**

---

## 🗄️ Repositories

Camada responsável por acesso ao banco via Prisma.

### ✔ Benefícios

* Desacoplamento da infraestrutura
* Facilidade de testes
* Clareza de responsabilidade

---

## 🚀 Otimizações Aplicadas

### ✔ 1. Evitar re-render desnecessário

* Uso de `useSyncExternalStore` para estado global (toast)

### ✔ 2. Snapshot estável

* Prevenção de loop infinito no React

### ✔ 3. Auto-dismiss de Toast

* Controle de lifecycle com `setTimeout`

### ✔ 4. Evitar múltiplos timers

* Uso de `Map` para controle de timeouts

---

## ⚡ UI e Performance

### ❌ Problema identificado

A criação de todos estava lenta devido a:

* Dependência de roundtrip completo
* Uso de `revalidatePath`
* Ausência de optimistic UI real

---

### ✔ Solução arquitetural

Implementação de **Optimistic UI**:

```txt
UI atualiza imediatamente → server persiste depois
```

### ✔ Benefícios

* UX instantânea
* Redução de percepção de latência
* Melhor fluidez da aplicação

---

## 🔔 Sistema de Toast

Implementado como **store global reativo**

### ✔ Características

* Baseado em `useSyncExternalStore`
* IDs únicos por toast
* Auto-dismiss configurável
* Cleanup de timeouts

---

## 🔐 Segurança

* Cookies `httpOnly`
* `sameSite: lax`
* Validação de sessão em todas actions
* RBAC aplicado no service layer

---

## 🧪 Tipagem e Validação

### ✔ TypeScript estrito

* Proibição de `any`
* Uso de `unknown` + type guards
* Interfaces explícitas

### ✔ Zod

* Validação de entrada nas boundaries
* Fail-fast

---

## 🧠 Decisões Arquiteturais Importantes

### ✔ Separação Action vs Service

Evita acoplamento entre framework e domínio.

---

### ✔ Sessão enriquecida (DTO)

Evita múltiplas queries na UI.

---

### ✔ Multi-tenant explícito

Sistema preparado para escalar para múltiplas organizações.

---

### ✔ Evitar lógica em componentes

Toda regra relevante está fora da UI.

---

### ✔ Uso de transações

Garante consistência de dados.

---

## 📈 Possíveis Evoluções

* Cache de sessão por request (`React cache`)
* Substituir `revalidatePath` por atualizações locais
* Implementar reconciliação de optimistic UI
* Paginação eficiente com cursor
* Observabilidade avançada (tracing)

---

## 🎓 Contexto Educacional

Este projeto faz parte de um **exercício de engenharia de software e arquitetura** que proponho aos meus alunos.

O objetivo não é apenas construir uma aplicação funcional, mas sim:

* Treinar pensamento arquitetural
* Identificar problemas reais de consistência e performance
* Aplicar padrões de projeto na prática
* Entender trade-offs entre simplicidade e escalabilidade

A proposta incentiva o aluno a sair do nível de “código que funciona” e evoluir para **“sistemas bem projetados”**.

---

## ✅ Conclusão

Este projeto demonstra:

* Arquitetura limpa aplicada no frontend moderno
* Uso avançado do Next.js App Router
* Integração consistente entre UI, domínio e infraestrutura
* Preocupação com performance, UX e escalabilidade

Mais importante: ele reflete decisões reais de engenharia, não apenas implementação técnica.

---
