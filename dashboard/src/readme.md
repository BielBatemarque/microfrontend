# 🧭 Roteamento Interno em Microfrontends (React + Module Federation)

Este documento registra **o aprendizado prático** sobre roteamento interno em microfrontends React usando **Vite + Module Federation**, baseado em um erro real enfrentado durante a implementação.

O objetivo é deixar claro:

- como **o roteamento deve ser dividido entre Host e Remote**
- quais erros comuns causam **empilhamento de rotas** e **tela branca**
- qual é a **arquitetura correta** para microfrontends

---

## 🎯 Contexto

Temos dois projetos:

- **Host** → aplicação principal
- **Dashboard (Remote)** → microfrontend carregado via Module Federation

A URL final desejada era:

```
http://localhost:5173/dashboard
http://localhost:5173/dashboard/reports
http://localhost:5173/dashboard/settings
```

---

## ❌ Problemas Enfrentados

### 1. Empilhamento de rotas

Exemplos de URLs quebradas que surgiram:

```
/dashboard/settings/reports
/dashboard/reports/reports
```

📌 **Causa**: uso incorreto de rotas relativas (`to="reports"`) sem um layout bem definido ou com múltiplos routers competindo entre si.

---

### 2. Tela branca ao usar `<Link>` e `<Routes>`

Erro típico:

```
useContext(...) is null
An error occurred in the <Link> component
```

📌 **Causa**: o microfrontend estava tentando usar `BrowserRouter` internamente, criando **dois routers globais** (Host + Remote).

---

### 3. Remote não carregava (`remoteEntry.js`)

Erro:

```
Failed to fetch dynamically imported module
ERR_CONNECTION_REFUSED
```

📌 **Causa**: tentar rodar o microfrontend remoto em modo `dev`.

> ⚠️ Module Federation **exige build + servidor estático** para o remote.

---

## ✅ Arquitetura Correta de Roteamento

### 🧠 Regra de ouro

> **O Host controla o BrowserRouter.** > **O Microfrontend controla apenas rotas internas.**

---

## 🏠 Host (Router Global)

```jsx
import React, { Suspense } from "react";
import { Link, Routes, Route } from "react-router-dom";

const DashboardApp = React.lazy(() => import("dashboard/App"));

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>

      <Suspense fallback={<p>Carregando dashboard...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard/*" element={<DashboardApp />} />
        </Routes>
      </Suspense>
    </>
  );
}
```

📌 Observe o `/*`: ele delega o controle das subrotas ao microfrontend.

---

## 📦 Microfrontend (Dashboard)

### Router interno (SEM BrowserRouter)

```jsx
import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./DashboardLayout";
import Home from "./pages/home";
import Reports from "./pages/reports";
import Settings from "./pages/settings";

export default function App(props) {
  return (
    <Routes>
      <Route element={<DashboardLayout {...props} />}>
        <Route index element={<Home />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
```

---

## 🧱 Layout com `<Outlet>`

```jsx
import { Link, Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div>
      <nav>
        <Link to="/dashboard">Home</Link>
        <Link to="/dashboard/reports">Reports</Link>
        <Link to="/dashboard/settings">Settings</Link>
      </nav>

      <Outlet />
    </div>
  );
}
```

📌 Aqui usamos **rotas absolutas** para evitar empilhamento.

---

## 🚀 Como rodar corretamente

### Dashboard (Remote)

```bash
npm run build
npx serve dist -l 5174
```

Acesse para testar:

```
http://localhost:5174/assets/remoteEntry.js
```

---

### Host

```bash
npm run dev
```

---

## ✅ Resultado Final

- URLs corretas
- Navegação funcional
- Sem empilhamento
- Host e microfrontend desacoplados
- Arquitetura alinhada com padrões reais de microfrontends

---

## 🧠 Aprendizado-chave

✔ Microfrontend **não cria BrowserRouter**
✔ Host controla a URL global
✔ Remote controla apenas suas páginas internas
✔ `/*` no host é obrigatório
✔ `Outlet` resolve layout + navegação
✔ Federation exige **build + server estático**

---

📌 Este erro foi essencial para entender **como microfrontends realmente funcionam na prática**, indo muito além de exemplos simplificados.
