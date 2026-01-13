import React, { useState, useEffect } from "react";
import "./stylesSentItems.css";
import { collection, getDoc,updateDoc,onSnapshot,deleteDoc,doc,setDoc, waitForPendingWrites} from "firebase/firestore";
import {db} from "../../firebase/config"
import {SentItemOrder,order,orderApproverModal} from "../../testData/order"
import Modal from 'react-modal';
import ReactTooltip from 'react-tooltip';
import Badge from '@mui/material/Badge';
import {CheckCompatibility} from "../../CableCompatibilty/CableCompatibility"
import { submitForApprovalFromRejection } from "../Cables/approveCables";
import CableInfo from "./CableInfo"
const customStyles = {
	overlay: {
		zIndex : '4'
	},
	content: {
	  top: '50%',
	  left: '50%',
	  right: 'auto',
	  borderRadius:"25",
	  marginRight: '-50%',
	  transform: 'translate(-50%, -50%)',
	  borderRadius:"10px",
	
	},
  };

export default function ShowSentItems(props) {
	//5-26 gets information from user.js (testData>Users)
	const [sentItems, setsentItems] = useState([{}]);
	const [modalIsOpen, setIsOpen] = React.useState(false);
	const [modalCable, setModalCable] = useState([]);
	
	function closeModal() {
		setIsOpen(false);
		setModalCable([])
	  }
	const openModalView = (cable) => {
		setIsOpen(true);
		setModalCable(cable);
	}
	const handleSubmitUpdate = (event, cable, key) => {
		event.preventDefault();
		var  text = event.target.value;
		var temp = cable;
		temp[key] = text;
		setModalCable(temp);
		const docRef = onSnapshot(doc(db, "users", props.user), (doc) => {
			setsentItems(doc.data().history)
		  })
		  return docRef
	};
	const updateCableDB  = async (cable) => {
		const docRef = doc(db, "users", props.user);
		const docSnap = await getDoc(docRef);
		if(docSnap.exists()){
			var arr = docSnap.data().history
			var index = arr.findIndex(function(cables) {
				return cable.CableNumber == cables.CableNumber;
			  });
			  
			  arr[index] = cable;
			  const catagoryCol = collection(db,'users')
			  updateDoc(doc(catagoryCol, props.user), {history: arr}).then((err) => console.log(err))
			}else{
				console.log("No Document")
			}
			const get = getDoc(doc(db, "users", props.user), (doc) => {
				setsentItems(doc.data().history.map(v => ({...v, select:false})))
			  })
		  closeModal();
		  return get
	 }

	
useEffect(() => {
	const docRef = onSnapshot(doc(db, "users", props.user), (doc) => {
		setsentItems(doc.data().history)
	  })
	  return docRef
	  
}, []);

	return (
		<div>
			<Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={customStyles}
        contentLabel="Example Modal"
      >
	
		<section style={{marginBottom:"10px"}}>
		<div style={{top:"7%",position:"absolute"}}>
		</div>
		{modalCable.Status == "REJECTED" ? 
		<div className="centerWrapper" style={{flexDirection:"row"}}>
		<button className="buttonModalCables" onClick={() => {
			submitForApprovalFromRejection(modalCable,props.user)
			closeModal()}}>Resend Approval</button>
			<button className="buttonModalCables" onClick={() => updateCableDB(modalCable)}>Update Cable</button>
		</div>
		: null}
		</section>
		<div className={"grid-container"}>
		<div style={{margin:50}}>
			{orderApproverModal.map(key => {
				return( 
				<CableInfo cable={modalCable} keyVal={key} handleSubmitUpdate={handleSubmitUpdate}/>
				)
			})}
			</div>
			</div>
		
        
      </Modal>
		<div className="tableDiv">
			<div className="innerDiv">
				<table className="table">
					<thead className="tableHeaderBackground">
						<tr>
							{SentItemOrder.map((header,index) => {
								return <th key={index}>{header}</th>;
							})}
						</tr>
					</thead>
					<tbody>
						{sentItems.slice(0).reverse().map((cable, index) => {
							return (
								<tr>
									{SentItemOrder.map((key,index) => {
										if(key == "CableNumber"){
											return(
												<td  className="relative-parent" >
											<Badge badgeContent="!" color="warning" invisible={modalIsOpen ? true : cable.Status == "REJECTED" ? false : true}>
											<button className="openModal" onClick={(e) => openModalView(cable)}>{cable[key]}</button>
											</Badge>
											
										</td>
											)
										}else if(key == "Date"){
											return(
												<td key ={index}  >
												<p>{new Date(cable[key]).toLocaleDateString()}</p>
											</td>
											)
										}else{
											return(
										<td key ={index}  >
											<p className={cable[key] == "PENDING" ? "PENDING" : cable[key] == "APPROVED" ? "APPROVED" : cable[key] == "REJECTED" ? "REJECTED" : "NORMAL"}>{cable[key]}</p>
										</td>)}
						})}
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</div> 
		</div>
	);
}
