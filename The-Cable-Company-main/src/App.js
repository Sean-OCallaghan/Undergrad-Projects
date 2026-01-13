import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import CableListing from "./pages/CableListing"
import CreateNew from "./pages/CreateNew";
import Dashboard from "./pages/Dashboard"
import SentItems from "./pages/Sent-Items";
import Projects from "./pages/Projects";
import ProjectDashboard from "./pages/ProjectDashboard";
import React, {useEffect,useState} from 'react'
import { useAuth,authentication} from "../src/firebase/config"
import {getAuth, onAuthStateChanged,signOut} from "firebase/auth";
import { collection, getDoc,doc} from "firebase/firestore";
import {db} from "../src/firebase/config"

function App() {
  const [user,setUser] = useState('');
  const [userInfo,setUserInfo] = useState('');
   useEffect(() => {
     const unsub =  onAuthStateChanged(authentication, user => {
      setUser(user.uid)
      const getDocument = async () => {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        setUserInfo(docSnap.data().user)
      }
      getDocument()
      });
     return unsub;
   }, [])
  return (
    <BrowserRouter>
    
    <Routes>
      <Route path="/Dashboard" element={<Dashboard user={user} userInfo={userInfo}/>} />
      <Route path="/cable-listing" element={<CableListing user={user} userInfo={userInfo}/>} />
      <Route path="/create-new" element={<CreateNew userInfo={userInfo} user={user}/>} />
      <Route path="/sent-items" element={<SentItems user={user} userInfo={userInfo}/>} />
      <Route path="/projects" element={<Projects user={user} userInfo={userInfo}/>} />
      <Route path="/project-dashboard" element={<ProjectDashboard user={user} userInfo={userInfo}/>} />
      <Route path="/" element={<Login />} />
    </Routes>
      
    </BrowserRouter>
  );
}

export default App;
