# Microfrontends com React + Vite (Module Federation)

Este repositório é um **exemplo educacional** de como configurar **microfrontends em React** utilizando **Vite** e **Module Federation** (`@originjs/vite-plugin-federation`).

O objetivo é demonstrar, **do zero**, como fazer um **Host** consumir um **Microfrontend Remoto**, passando pelos principais desafios reais encontrados no processo.

---

## 📦 Estrutura do projeto

```txt
microfrontends/
 ├─ host/        # Aplicação container
 └─ dashboard/   # Microfrontend remoto
```

- **host**: aplicação principal que carrega os microfrontends
- **dashboard**: microfrontend exposto e consumido pelo host

Cada pasta é um **app React totalmente independente**.

---

## 🧠 Conceito geral

- O **dashboard** expõe componentes via Module Federation
- O **host** importa esses componentes dinamicamente em runtime
- Em produção (e neste setup local), o microfrontend é **buildado e servido estaticamente**
- O host pode rodar normalmente em modo de desenvolvimento

---

## ⚙️ Tecnologias utilizadas

- React
- Vite
- @originjs/vite-plugin-federation
- http-server (via `npx`, apenas para servir build)

---

## 🚀 Como rodar o projeto

### 1️⃣ Instalar dependências

Em **cada projeto**:

```bash
cd dashboard
npm install

cd ../host
npm install
```

---

### 2️⃣ Buildar o microfrontend (dashboard)

> ⚠️ Importante: com Vite + Module Federation, o `remoteEntry.js` **só existe após o build**.

```bash
cd dashboard
npm run build
```

Isso irá gerar:

```txt
dashboard/dist/assets/remoteEntry.js
```

---

### 3️⃣ Servir o build do dashboard com CORS habilitado

O microfrontend precisa ser acessível por outro domínio/porta, então **CORS é obrigatório**.

Use `http-server` via `npx`:

```bash
npx http-server dist -p 5174 --cors
```

Teste no navegador:

```
http://localhost:5174/assets/remoteEntry.js
```

✔ Deve abrir um arquivo JavaScript (não HTML)

---

### 4️⃣ Rodar o host

Em outro terminal:

```bash
cd host
npm run dev
```

Abra:

```
http://localhost:5173
```

Se tudo estiver correto, você verá o conteúdo do **dashboard renderizado dentro do host**.

---

## 🧩 Configurações importantes

### Dashboard (`dashboard/vite.config.js`)

```js
federation({
  name: "dashboard",
  filename: "remoteEntry.js",
  exposes: {
    "./App": "./src/App.jsx",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
  },
});
```

### Host (`host/vite.config.js`)

```js
federation({
  name: "host",
  remotes: {
    dashboard: "http://localhost:5174/assets/remoteEntry.js",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
  },
});
```

### Import no Host

```jsx
const DashboardApp = React.lazy(() => import("dashboard/App"));
```

---

## 🚨 Problemas enfrentados (e aprendizados)

### ❌ Tela branca após o Suspense

**Causas identificadas:**

- `remoteEntry.js` inexistente em modo dev
- Uso incorreto de `shared` como array
- React duplicado (sem `singleton`)
- Erro de CORS ao servir o build

### ✅ Soluções aplicadas

- Buildar o microfrontend antes de consumir
- Servir o build estaticamente
- Configurar `shared` com `singleton: true`
- Habilitar CORS no servidor estático

---

## 🌍 Por que isso acontece?

- Microfrontends são carregados **em runtime**
- Cada app roda em **origens diferentes**
- O navegador aplica regras rígidas de **CORS**
- Module Federation depende de **contratos corretos entre apps**

Tudo isso faz parte de um setup **realista de produção**.

---

## 📌 Regras de ouro aprendidas

- Microfrontend remoto = **buildado**
- Host pode rodar em dev
- `remoteEntry.js` é um artefato de build
- React **sempre singleton**
- CORS **sempre necessário**

---

## 🔜 Próximos passos possíveis

- Roteamento com React Router no host
- Comunicação entre host e microfrontends
- Compartilhamento de design system
- Uso de variáveis de ambiente (`.env`)
- Migração para TypeScript
- Estrutura de monorepo (Nx / Turbo)

---

## 🏁 Conclusão

Este projeto representa **os primeiros passos reais** com microfrontends em React.

Os problemas enfrentados aqui são **os mesmos encontrados em projetos profissionais**, e superá-los é parte fundamental do aprendizado.

Se você chegou até aqui, você **já entende microfrontends muito além da teoria** 🚀
