# Jenkins Frontend Pipeline

Projeto utilizando **Jenkins**, **React**, **TypeScript**, **Vite** e **Vitest**.

<img width="1348" height="541" alt="image" src="https://github.com/user-attachments/assets/29233671-ad23-4668-a9d8-973f84dccebb" />



O objetivo deste projeto é demonstrar uma esteira automatizada de validação, testes e build de uma aplicação front-end, utilizando Jenkins rodando localmente via Docker e código versionado no GitHub.

---

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- Vitest
- Testing Library
- ESLint
- Jenkins
- Docker
- GitHub

---

## Objetivo do projeto

Este projeto foi criado para praticar e demonstrar um fluxo de CI/CD com Jenkins aplicado a uma aplicação front-end.

A pipeline executa automaticamente as seguintes etapas:

1. Checkout do código no GitHub
2. Instalação das dependências
3. Validação de lint
4. Execução dos testes automatizados
5. Geração do build de produção
6. Arquivamento dos artefatos gerados

---

## Fluxo visual da pipeline

```mermaid
flowchart LR
    A[Desenvolvedor faz push no GitHub] --> B[Jenkins inicia a pipeline]
    B --> C[Checkout do código]
    C --> D[Instalação das dependências npm ci]
    D --> E[Validação de lint]
    E --> F[Execução dos testes com Vitest]
    F --> G[Build da aplicação com Vite]
    G --> H[Geração da pasta dist]
    H --> I[Arquivamento dos artefatos no Jenkins]
    I --> J[Pipeline finalizada com sucesso]
