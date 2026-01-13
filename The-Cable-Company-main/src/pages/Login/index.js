import React, {useState,useCallback} from "react";
import { Link, useNavigate} from "react-router-dom";

import SLACLOGO from "../../assets/slaclogotransparent.png";
import WAVES from "../../assets/waves.png";
import MAIL from "../../assets/mail.png";
import LOCK from "../../assets/lock.png";
import { db,authentication, handleSignOut,useAuth} from '../../firebase/config'
import { createUserWithEmailAndPassword,signInWithEmailAndPassword } from "firebase/auth";
import "./styles.css";
import {user} from "../../testData/Users/user"
import {admin} from "../../testData/Users/admin"
const Login = () => {
  const navigate = useNavigate();
  
  

  const handleSubmit = (event) => {
    event.preventDefault();
    
    var {email, password} = document.forms[0];

      signInWithEmailAndPassword(authentication, email.value, password.value)
  .then((re) => {
   console.log('Signed in')
   

   navigate('/dashboard');
  })
  .catch((error) => {
    console.log(error)
  });
  };
  
  return (
    <main className="login">
      <form className="login_form" onSubmit={handleSubmit}>
        <img className="login_form_logo" src={SLACLOGO} alt="Logo" />
        <p className="login_form_title">Login</p>
        <div className="login_form_field">
          <p className="login_form_field_title">
            User Portal Email/Account Name
          </p>
          <div className="login_form_field_input">
            <img
              className="login_form_field_input_icon"
              src={MAIL}
              alt="Email"
            />
            <input type="text" name="email" required/>
          </div>
        </div>
        <div className="login_form_field">
          <p className="login_form_field_title">Password</p>
          <div className="login_form_field_input">
            <img
              className="login_form_field_input_icon"
              src={LOCK}
              alt="Lock"
            />
            <input type="password" name="password" required/>
          </div>
        </div>
        
          <button className="login_form_button" type="submit">
            LOGIN
          </button>
       
      </form>
      <div className="login_footer"></div>
      <img className="login_waves" src={WAVES} alt="Waves" />
    </main>
  );
};

export default Login;