import React, { useState, useEffect } from "react";
import "../Cables/styles.css";
import { collection, getDoc,updateDoc,onSnapshot,doc} from "firebase/firestore";
import {db} from "../../firebase/config"
import { submitForApproval } from "./approveCables";
import {orderApproverModal,orderApprover} from "../../testData/order"
import Modal from 'react-modal';
import CablesRow from "./CablesRow";
const customStyles = {
	content: {
	  top: '50%',
	  left: '50%',
	  right: 'auto',
	//   bottom: 'auto',
	  marginRight: '-50%',
	  transform: 'translate(-50%, -50%)',
	  borderRadius:"20px",
	},
  };

function TeamCables(props) {
  const [cables, setCables] = useState([]);
  const [modalIsOpen, setIsOpen] = useState(false);
  const [modalCable, setModalCable] = useState({});

  const handleSubmitUpdate = (event, cable, key) => {
	event.preventDefault();
	var  text = event.target.value;
	var temp = cable;
	temp[key] = text;
	setModalCable(temp);
	
};
const updateCableDB  = async (cable) => {
	const docRef = doc(db, "projects", props.project);
	const docSnap = await getDoc(docRef);
	if(docSnap.exists()){
		var arr = docSnap.data().cables
		var index = arr.findIndex(function(cables) {
			return cable.CableNumber == cables.CableNumber;
		  });
		  
		  arr[index] = cable;
		  const catagoryCol = collection(db,'projects')
		  updateDoc(doc(catagoryCol, props.project), {cables: arr}).then((err) => console.log(err))
		}else{
			console.log("No Document")
		}
		const get = getDoc(doc(db, "projects", props.project), (doc) => {
			setCables(doc.data().cables.map(v => ({...v, select:false})))
		  })
	  closeModal();
	  return get
 }

  const ApproveCables  = async () => {
	let approveCables = [];
    cables.forEach(d => {
      if (d.select) {
        approveCables.push(d);
      }
    });
////////////////////////////////////////////// //CHANGE STATUS FOR USER THAT SUBMITTED CABLE////////////////////
		const uploadedRef = doc(db, "projects", props.project);
		const uploadedSnap = await getDoc(uploadedRef);
			var arr = uploadedSnap.data().cables
			console.log(arr)
		for(var i = 0; i < approveCables.length;i++){
			var index = arr.findIndex(function(cables) {
				return approveCables[i].CableNumber == cables.CableNumber;
			  });
			  arr.splice(index, 1)
		}
		updateDoc(doc(collection(db,'projects'), props.project), {cables: arr})
		for(var i = 0; i < approveCables.length;i++){
			console.log(i)
			var snap = await getDoc(doc(db, "users",approveCables[i].UploaderUID));

			var arr = snap.data().history
			var index = arr.findIndex(function(cables) {
				return approveCables[i].CableNumber == cables.CableNumber;
			  });
			  arr[index] = approveCables[i];
			  arr[index].Status = "APPROVED"
			  arr[index].Date = new Date().getTime()
			  arr[index].Approver = "Jane Doe"
			console.log(arr)
			 updateDoc(doc(collection(db,'users'), approveCables[i].UploaderUID), {history: arr})
		}
	
////////////////////////////////////////////// //CHANGE STATUS FOR USER THAT SUBMITTED CABLE////////////////////
	 

}
const rejectCables  = async () => {
	let approveCables = [];
    cables.forEach(d => {
      if (d.select) {
        approveCables.push(d);
      }
    });
////////////////////////////////////////////// //CHANGE STATUS FOR USER THAT SUBMITTED CABLE////////////////////
		const uploadedRef = doc(db, "projects", props.project);
		const uploadedSnap = await getDoc(uploadedRef);
			var arr = uploadedSnap.data().cables
			console.log(arr)
		for(var i = 0; i < approveCables.length;i++){
			var index = arr.findIndex(function(cables) {
				return approveCables[i].CableNumber == cables.CableNumber;
			  });
			  arr.splice(index, 1)
		}
		updateDoc(doc(collection(db,'projects'), props.project), {cables: arr})
		for(var i = 0; i < approveCables.length;i++){
			console.log(i)
			var snap = await getDoc(doc(db, "users",approveCables[i].UploaderUID));

			var arr = snap.data().history
			var index = arr.findIndex(function(cables) {
				return approveCables[i].CableNumber == cables.CableNumber;
			  });
			  arr[index] = approveCables[i];
			  arr[index].Status = "REJECTED"
			  arr[index].Date = new Date().getTime()
			  arr[index].Approver = "Jane Doe"
			console.log(arr)
			 updateDoc(doc(collection(db,'users'), approveCables[i].UploaderUID), {history: arr})
		
			}
		
	////////////////////////////////////////////// //CHANGE STATUS FOR USER THAT SUBMITTED CABLE////////////////////
		 
	const docRef = getDoc(doc(db, "projects", props.project), (doc) => {
		setCables(doc.data().cables.map(v => ({...v, select:false})))
	  })
	  return docRef
	}
  function closeModal() {
	setIsOpen(false);
  }

const openModalView = (cable) => {
	setIsOpen(true);
	setModalCable(cable)
}

  useEffect(() => {
    const docRef = onSnapshot(doc(db, "projects", props.project), (doc) => {
					setCables(doc.data().cables.map(v => ({...v, select:false})))
				  })
				  return docRef
  }, []);




  return (
    <div style={{marginTop:20,marginLeft:20}}>
				<Modal
		
		         isOpen={modalIsOpen}
		         onRequestClose={closeModal}
		         style={customStyles}
		         contentLabel="Example Modal"
		       >
		 		<section style={{marginBottom:"10px"}}>
		 		<div style={{top:"7%",position:"absolute"}}>
		 		<p onClick={closeModal}>X</p>
		 		</div>
		 		<div style={{left:"70%",position:"absolute"}}>
		 		<button className="buttonModalCables" onClick={() => updateCableDB(modalCable)}>Update Cable</button> 
		 		</div>
		 		</section>
		 		<div className={"grid-container"}> 
		 		<div style={{margin:50}}>
		 			{orderApproverModal.map(key => {
		 				return (
		 			 	 <div className={"grid-container"}>
		 			<div class="grid-item">{key}:</div>
		 			<div class="grid-item">
		 			 <input
		 			name="text"
		 			type="text"
		 			className="input"
		 			defaultValue={modalCable[key]}
		 			onChange={(e) =>
		 				handleSubmitUpdate(e,modalCable,key)
		 			}
		 		/>
		 		</div>
		 		</div>
		 				)
		 			})}
		 			</div>
		 </div> 
				
		       </Modal>
			   
	  <div className="tableDivCables">
	  <button
        className="approveCables"
        onClick={() => {
          ApproveCables();
        }}
      >
        Approve Cables
      </button>
	  <button
        className="approveCables"
        onClick={() => {
          rejectCables();
        }}
      >Reject Cables</button>
     <div className="innerDiv">
      <table className="table">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                onChange={e => {
                  let value = e.target.checked;
                  setCables(
                    cables.map(d => {
                      d.select = value;
                      return d;
                    })
                  );
                }}
              />
            </th>
            {orderApprover.map((header,index) => {
							return <th key={index}>{header}</th>;
							})}
          </tr>
        </thead>
        <tbody>
          <CablesRow
            cables={cables}
            setCables={setCables}
			openModalView={openModalView}
          />
        </tbody>
      </table>
	  </div>
	  </div>
    </div>
  );
}

export default TeamCables;
