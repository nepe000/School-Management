import { BrowserRouter, Route, Routes } from "react-router-dom";

import ProtectedRoutes from "./components/protectedroutes";
import Login from "./login/login";
import Home from "./pages/home";
import { AuthProvider } from "./context/authprovider";
import Assignment from "./pages/assignments";
import AppLayout from "./components/applayout";

import Dashboard from "./pages/dashboard";
import Students from "./pages/students";
import PublicRoutes from "./components/publicroutes";
import Settings from "./pages/settings";

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route element={<PublicRoutes />}>
            <Route path="/login" element={<Login />} />
          </Route>

          <Route element={<ProtectedRoutes />}>
            <Route element={<AppLayout />}>
              <Route path="/assignments" element={<Assignment />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Route>
          {/* <Route path="*" element={< />} /> */}
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
