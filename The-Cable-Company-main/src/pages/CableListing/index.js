import React ,{useEffect,useState} from "react";
import { useLocation,Link } from "react-router-dom";
import { collection, getDocs,onSnapshot,deleteDoc,doc} from "firebase/firestore"; 
import Profile from "../../components/Profile";
import Navigation from "../../components/Navigation";
import EDITICON from "../../assets/edit-icon.svg";
import Cables from "../../components/Cables/index";
import { db } from "../../firebase/config"
import "./styles.css";

const CableListing = (props) => {
	return (
		<main className="cablelisting">
			<Navigation className="dashboard_sidebar" />
			<Profile className="dashboard_navbar" user={props.userInfo}/>
			<section className="cablelisting_container">
					<Cables user={props.user}/>
			</section>
		</main>
	);
};

export default CableListing;
