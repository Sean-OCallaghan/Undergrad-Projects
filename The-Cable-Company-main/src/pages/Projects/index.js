import React ,{useEffect,useState} from "react";
import { useNavigate } from "react-router-dom";
import { onSnapshot,doc} from "firebase/firestore"; 
import Profile from "../../components/Profile";
import Navigation from "../../components/Navigation";
import { db } from "../../firebase/config"
import ProfileIcon from "../../assets/profile-icon.png";
import ProjectIcon from "../../assets/ios.png";
import ProjectIcon2 from "../../assets/onenote.png";
import "./styles.css";
import { autocompleteClasses } from "@mui/material";
import { textAlign } from "@mui/system";
// import 'react-calendar/dist/Calendar.css';
import Calendar from 'react-calendar'
const Projects = (props) => {
	const navigate = useNavigate();
	const [value, onChange] = useState(new Date());
	const [projects, setProjects] = useState(["ONENOTE","IOS"]);
	// useEffect(() => {
	// 	const docRef = onSnapshot(doc(db, "users", props.user), (doc) => {
	// 		setProjects(doc.data().user.projects)
	// 		console.log(doc.data().user)
	// 	  })
		  
	// 	  return docRef
		  
	// }, []);
	return (
		<main className="cablelisting">
			<Navigation className="dashboard_sidebar" />
			<Profile className="dashboard_navbar" user={props.userInfo}/>
			<section className="dashboard_container">
			<section className="projects_section">
				{projects.map((item,index) => {
				return (
					<div className="project_card">
						<div style={{flexDirection:"col",marginTop:"10%"}}>
						<h2 style={{textAlign:"center"}} className="project_name">{item}</h2>
						<div className="centerWrapper"> 
					<button className="buttonProjects" onClick={() => navigate('/project-dashboard',{state:{project: item}})}>View Cables</button>
					</div>
					</div>
					</div>
				)
			})}
				</section>
			</section>

			<section>
				<div className="project_calendar">
				<Calendar  onChange={onChange} value={value} />
				</div>
			</section>
			<section>
				<div className="team_members"></div>
				<img
          			src={ProfileIcon}
         			className="profile_icon1"
         			alt="pfp"
        		/>
				<div className="tm_title">Team Members</div>
				<div className="tm_name">Jane Doe</div>
				<div className="tm_subheading">Project 1 - Admin</div>

			</section>

			


		</main>
	);
};

export default Projects;
