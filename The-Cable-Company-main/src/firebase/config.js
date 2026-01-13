import { initializeApp } from 'firebase/app';
import { useEffect, useState} from "react";
import { getFirestore,getDocs,collection, onSnapshot} from 'firebase/firestore';
import {getAuth, onAuthStateChanged,signOut} from "firebase/auth";

const firebaseConfig = {
    apiKey: "",
    authDomain: "cablecompany-72085.firebaseapp.com",
    projectId: "cablecompany-72085",
    storageBucket: "cablecompany-72085.appspot.com",
    messagingSenderId: "571289130402",
    appId: "1:571289130402:web:3b89af1682df2008d50efb"
  };
  
const app = initializeApp(firebaseConfig);
 const db = getFirestore(app);
 const authentication = getAuth(app);
 export {authentication,db}

 export function handleSignOut(){
  signOut(authentication).then(() => {
    console.log("Signed Out")
  }).catch((error) => {
    console.log(error)
  });
 }

 export function useAuth(){
   const [user,setUser] = useState();

   useEffect(() => {
     const unsub = onAuthStateChanged(authentication, user => setUser(user));
     return unsub;
   }, [])
   return user
 }
