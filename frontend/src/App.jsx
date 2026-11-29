import { Link, Route,BrowserRouter as Router, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
function Layout() {
  const location =useLocation();
  //show navbar only on login and register page
  const showNavbar = ["/", "/Login", "/Register"].includes(location.pathname);
  return (
    <>
     {showNavbar && <Navbar /> } 
     {/*public Routes */}
      <Routes> 
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        {/*protected Routes */}
        <Route path="/Dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      </Routes>

    </>
  )

} 
function App() {      
return (
<Router>
  <Layout />
</Router>

  );

}

  export default App;
