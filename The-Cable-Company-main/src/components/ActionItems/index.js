import React, { useState, useEffect } from "react";
import "../../pages/Dashboard/styles.css";
import { collection, getDoc,updateDoc,onSnapshot,doc} from "firebase/firestore";
import {db} from "../../firebase/config"
import "./styles.css"
export default function ActionItems(props) {
	const [actionItems, setActionItems] = useState([]);
	useEffect(() => {
		const docRef = onSnapshot(doc(db, "users", props.user), (doc) => {
			setActionItems(doc.data().history.filter((item) => item.Status == "REJECTED"))
		  })
		  return docRef
		  
	}, []);
	console.log(actionItems)
	return (
		<section className="dashboard_container_section action_section">
		<div className="dashboard_container_section_title">
		  <div className="dashboard_container_section_title_text">
			Action Items
		  </div>
		  <div className="dashboard_container_section_title_sub">
			Approvers
		  </div>
		</div>
		{actionItems.length == 0 ? 
		<h1>No Action Items</h1>: 
		<ul className="action_items">
			{actionItems.map((item) => {
				return(

				
 <li className="action_items_item">
			
 <div className="action_items_item_content">
   <p className="action_items_item_content_description">
	 Cable Number: {item.CableNumber} {item.Feedback}
   </p>
   <p className="action_items_item_content_sub-description">
	  - {item.Approver}
   </p>
 </div>
 
</li>)
			})}
		</ul>
}
	  </section>
	);
}
