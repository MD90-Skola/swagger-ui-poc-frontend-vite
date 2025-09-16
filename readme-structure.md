frontend/
├─ 📝 package.json
├─ ⚙️ vite.config.js
├─ 📝 README.md
├─ 📁 public/
│  ├─ 🖼️ favicon.svg
│  └─ 🖼️ icons/                    (PWA/ikonfiler om du vill)
├─ 📁 src/
│  ├─ 🗃️ main.jsx
│  ├─ 🗃️ App.jsx
│  ├─ 📁 assets/
│  │  ├─ 🖼️ logo.svg
│  │  └─ 🖼️ ui/                   (ikoner/bilder för UI)
│  ├─ 📁 styles/
│  │  ├─ 📝 globals.css
│  │  └─ 📝 components.css
│  ├─ 📁 components/
│  │  ├─ 🗃️ Layout.jsx           (navbar/sidebar/container)
│  │  ├─ 🗃️ LoginForm.jsx
│  │  ├─ 🗃️ RegisterForm.jsx
│  │  ├─ 🗃️ TaskForm.jsx         (“Add New Task”)
│  │  ├─ 🗃️ TaskList.jsx         (lista + actions)
│  │  ├─ 🗃️ TaskItem.jsx         (individuell rad/kort)
│  │  ├─ 🗃️ TaskToolbar.jsx      (Filter/Sort)
│  │  └─ 🗃️ SearchBar.jsx        (sökmotor)
│  ├─ 📁 pages/
│  │  ├─ 🗃️ LoginPage.jsx
│  │  ├─ 🗃️ RegisterPage.jsx
│  │  ├─ 🗃️ TasksPage.jsx        (TaskForm + TaskList + SearchBar)
│  │  └─ 🗃️ NotFound.jsx
│  ├─ 📁 context/
│  │  └─ 🗃️ AuthContext.jsx      (user state, login/logout)
│  ├─ 📁 hooks/
│  │  ├─ 🗃️ useAuth.js
│  │  └─ 🗃️ useTasks.js          (fetch/search/pagination)
│  ├─ 📁 services/
│  │  ├─ 🗃️ api.js               (fetch helper + base URL/proxy)
│  │  ├─ 🗃️ authService.js       (login/register/me/logout)
│  │  └─ 🗃️ taskService.js       (CRUD, approve/cancel, search)
│  ├─ 📁 router/
│  │  └─ 🗃️ AppRouter.jsx        (routes, ProtectedRoute)
│  └─ 📁 ui/                      (små återanvändbara UI-block)
│     ├─ 🗃️ Button.jsx
│     ├─ 🗃️ Input.jsx
│     └─ 🗃️ Card.jsx
