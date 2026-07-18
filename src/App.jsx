import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./Pages/Layout";
import { Signup } from "./Pages/Signup";
import { Home } from "./Pages/Home";
import { Login } from "./Pages/Login";
import { Toaster } from "react-hot-toast";
import { Dashboard } from "./Dashboard/Dashboard";
import { ProtectedRoute } from "./Components/ProtectedRoute";
import { Createblogpage } from "./Dashboard/Createblogpage";
import { EditBlog } from "./Dashboard/EditBlog";
import { BlogDetail } from "./Dashboard/BlogDetail";
import { ProfilePage } from "./Dashboard/ProfilePage";
import { BlogByCategory } from "./Pages/BlogByCategory";


function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/blogbycategory/:category" element={<BlogByCategory />} />

          <Route path="/dashboard/:userid" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/createblog/:userid" element={<ProtectedRoute><Createblogpage /></ProtectedRoute>} />
          <Route path="/editblog/:postid" element={<ProtectedRoute><EditBlog /></ProtectedRoute>} />
          <Route path="/blogdetail/:userid/:postid" element={<ProtectedRoute><BlogDetail /></ProtectedRoute>} />
          <Route path="/editprofile/:userid" element={<ProfilePage/>}/>







           
          
             


          </Route>

      </Routes>

      
    </BrowserRouter>
    <Toaster/>
    </>
  );
}

export default App;