import { Link, Route,BrowserRouter as Router, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import ProtectedRoute from "./components/ProtectedRoute";
import AddProject from "./pages/AddProject";
import EditProject from "./pages/EditProject";
import { Toaster } from "react-hot-toast";
import Tasks from "./pages/Tasks";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";
import ProjectDetails from "./pages/ProjectDetails";
import Teammate from "./pages/Teammate";
import ChooseRole from "./pages/ChooseRole";
import VerifyEmail from "./pages/VerifyEmail";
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
            
            {/* Projects Route */}
            <Route path='/Projects'
            element={
            <ProtectedRoute>
              <Projects />
            </ProtectedRoute>} />


            
          {/* Add Project Route */}
              <Route path='/Projects/Add'
            element={
            <ProtectedRoute>
              <AddProject />
            </ProtectedRoute>} />


        {/* Edit Project Route */}
          <Route path='/Projects/Edit/:id'
            element={
            <ProtectedRoute>
              <EditProject />
            </ProtectedRoute>} />

{/* Tasks Route */}
 <Route path='/Tasks'
       element={
       <ProtectedRoute>
        <Tasks />
       </ProtectedRoute>} />

{/*Add Tasks Route */}
        <Route path='/Tasks/Add'
            element={
            <ProtectedRoute>
              <AddTask />
            </ProtectedRoute>} />


               {/* Edit Task Route */}
          <Route path='/Tasks/Edit/:id'
            element={
            <ProtectedRoute>
              <EditTask />
            </ProtectedRoute>} />

            <Route path="/verify-email" element={
               <ProtectedRoute>
              <VerifyEmail />
              </ProtectedRoute>
              } />

      {/* Project Details Route */}
        <Route path='/ProjectDetails/:id'
            element={
            <ProtectedRoute>
              <ProjectDetails />
            </ProtectedRoute>} />

            

{/* Teammate Route */}
            <Route path='/Projects/ChooseRole/Teammate'
       element={
       <ProtectedRoute>
        <Teammate />
       </ProtectedRoute>} />

       {/* Choose Role Route */}
            <Route path='/Projects/ChooseRole'
       element={
       <ProtectedRoute>
        <ChooseRole />
       </ProtectedRoute>} />


   </Routes>
  </>

  )

} 
function App() {      
return (
  <>
  <Toaster
        position="top-center"
        reverseOrder={false}
      />

      {<Router>
        <Layout />
</Router>}
</>
  );

}

  export default App;
