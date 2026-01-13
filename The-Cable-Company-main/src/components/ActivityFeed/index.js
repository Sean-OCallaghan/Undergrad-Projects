import React, { useState, useEffect } from "react";
import "../../pages/Dashboard/styles.css";
import { collection, getDoc,updateDoc,onSnapshot,doc} from "firebase/firestore";
import {db} from "../../firebase/config"
import "./styles.css"
import {order} from "../../testData/order"
import REJECTEDACTIVTY from "../../assets/rejected.png";
import PENDINGACTIVTY from "../../assets/pending.png";
import APPROVEDACTIVTY from "../../assets/approve.png";
import ReactTimeAgo from 'react-time-ago'

export default function ActivityFeed(props) {
	const [activity, setActivity] = useState([]);
	useEffect(() => {
		const docRef = onSnapshot(doc(db, "users", props.user), (doc) => {
			setActivity(doc.data().history)
		  })
		  return docRef
		  
	}, []);
	return (
		<section className="dashboard_container_section activity_section">
		<div className="dashboard_container_section_title">
		  <p className="dashboard_container_section_title_text">
			Activity Feeds
		  </p>
		</div>
		{activity.length == [] ?
		<h1>No Activity</h1>: 
		<ul className="activity_feed">
		{activity.slice(0).reverse().map((item,index) => {
			return( 
 <li className="activity_feed_item">
 <img
   className="activity_feed_item_status"
   src={item.Status == "PENDING" ? PENDINGACTIVTY :item.Status == "APPROVED" ? APPROVEDACTIVTY: item.Status == "REJECTED" ? REJECTEDACTIVTY:PENDINGACTIVTY }
   alt="activity"
 ></img>
 <div className="activity_feed_item_message" style={{}}>
   Your uploaded Cable Number: <b>{item.CableNumber}</b> {item.Status == "APPROVED" ? <p>has been approved.</p> : item.Status == "REJECTED" ? <p>has been rejected.</p>  :<p>is under review.</p>}
 </div>
 <div className="activity_feed_item_date"><ReactTimeAgo date={item.Date} locale="en-US"/></div>
</li>
			)
})}
		</ul>
}
	  </section>
	);
}
