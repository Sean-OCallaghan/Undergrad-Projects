import React ,{useEffect,useState} from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";
import {useLocation} from "react-router-dom";
import Navigation from "../../components/Navigation";
import Profile from "../../components/Profile";
import PROFILEICON from "../../assets/profile-icon.png";
import APPROVERICON from "../../assets/approver-icon.png";
import RETURNEDACTIVTY from "../../assets/activity-returned.png";
import ActivityFeed from "../../components/ActivityFeed/index"
import { db } from "../../firebase/config"
import ActionItems from "../../components/ActionItems";
import { collection, getDoc,doc,setDoc,onSnapshot} from "firebase/firestore";
import "./styles.css";


ChartJS.register(ArcElement, Tooltip, Legend);



const data = {
  labels: ["Approved", "Pending","Rejected"],
  datasets: [
    // Below shows the chart, it has to be aligned with labels above in order
    {
      data: [1, 1, 1],
      backgroundColor: [
        "rgba(0, 188, 131, 0.2)",
        "rgb(252, 188, 39, 0.2)",
        "rgb(253, 125, 125, 0.2)",
      ],
      borderColor: [
        "rgba(0, 188, 131, 1)",
        "rgb(252, 188, 39, 1)",
        "rgb(253, 125, 125, 1)",
      ],
      borderWidth: 1,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "left",
      labels: {
        fontColor: "black",
        boxWidth: 20,
        padding: 20,
        font: {
          size: 20,
        },
      },
    },
  },
};


const Dashboard = (props) => {
  const location = useLocation();
  const [user, setUser] = useState(0);
  const [chart, setChart] = useState(data);
  
		
    

  useEffect(() => {
		const docRef = onSnapshot(doc(db, "users", props.user), (doc) => {
      if(doc.data().history.length != 0){
      var approve = 0;
      var reject = 0;
      var returned = 0;
      var pending = 0;
      for(var i = 0; i < doc.data().history.length; i++){
          if(doc.data().history[i].Status == "PENDING"){
            pending++;
          }
          if(doc.data().history[i].Status == "APPROVED"){
            approve++;
          }
          if(doc.data().history[i].Status == "REJECTED"){
            reject++;
          }
        }
        const data = {
          labels: ["Approved", "Pending", "Rejected"],
          datasets: [
            // Below shows the chart, it has to be aligned with labels above in order
            {
              data: [approve, pending,reject],
              backgroundColor: [
                "rgba(0, 188, 131, 0.2)",
                "rgb(252, 188, 39, 0.2)",
                "rgb(253, 125, 125, 0.2)",
              ],
              borderColor: [
                "rgba(0, 188, 131, 1)",
                "rgb(252, 188, 39, 1)",
                "rgb(253, 125, 125, 1)",
              ],
              borderWidth: 1,
            },
          ],
        }; 
        setChart(data)
      }else{
        return
      }
    })
		  return docRef
		  
	}, []);
  return (
    <main className="dashboard">
      <Navigation className="dashboard_sidebar" />
      <Profile className="dashboard_navbar" user={props.userInfo} />
      <section className="dashboard_container">
      <ActionItems user={props.user}/>
       <ActivityFeed user={props.user}/>
        {/* <section className="dashboard_container_section cable_section">
          <div className="dashboard_container_section_title">
            <p className="dashboard_container_section_title_text">
              Cable Listing
            </p>
            <p className="dashboard_container_section_title_sub">Modified</p>
          </div>
          <ul className="cable-listing">
            <li className="cable-listing_item">
              <p className="cable-listing_item_title">Cable#09123</p>
              <p className="cable-listing_item_date">4/2/2022</p>
            </li>
          </ul>
        </section> */}
        <section className="dashboard_container_section upload_section">
          <div className="dashboard_container_section_title">
            <p className="dashboard_container_section_title_text">
              Upload Chart
            </p>
          </div>
          <div className="chart_container">
            <Pie data={chart} options={options} className="chart" />
          </div>
        </section>
      </section>
    </main>
  );
};

export default Dashboard;
