import React ,{useEffect,useState} from "react";
import { useNavigate,useLocation } from "react-router-dom";
import Profile from "../../components/Profile";
import Navigation from "../../components/Navigation";
import TeamCables from "../../components/TeamCables/index";
import "./styles.css";

const ProjectDashboard = (props) => {
	const {state} = useLocation();
	const {project} = state;
	return (
		<main className="cablelisting">
			<Navigation className="dashboard_sidebar" />
			<Profile className="dashboard_navbar" user={props.userInfo}/>
			<section className="cablelisting_container">

					<TeamCables project={project}/>
				
			</section>
		</main>
	);
};

export default ProjectDashboard;
