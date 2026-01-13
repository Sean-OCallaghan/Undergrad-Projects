import React, { useState, useEffect } from "react";
import "../Cables/styles.css";
import { collection, getDoc,updateDoc,onSnapshot,doc} from "firebase/firestore";
import {db} from "../../firebase/config"
import { submitForApproval } from "./approveCables";
import {order,tableOrder} from "../../testData/order"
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





function Cables(props) {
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
  function closeModal() {
	setIsOpen(false);
	setModalCable({})
  }

const openModalView = (cable) => {
	setIsOpen(true);
	setModalCable(cable)
}

  useEffect(() => {
    const docRef = onSnapshot(doc(db, "uploadedCables", props.user), (doc) => {
					setCables(doc.data().cables.map(v => ({...v, select:false})))
				  })
				  return docRef
  }, []);


  const ApproveCables = () => {
    let tempCables = [];
    cables.forEach(d => {
      if (d.select) {
        tempCables.push(d);
      }
    });
	console.log(tempCables)
		submitForApproval(tempCables,props.user)	
			
	const docRef = getDoc(doc(db, "uploadedCables", props.user), (doc) => {
		setCables(doc.data().cables.map(v => ({...v, select:false})))
	  })
	  return docRef
  };
  const updateCableDB  = async (cable) => {
	const docRef = doc(db, "uploadedCables", props.user);
	const docSnap = await getDoc(docRef);
	if(docSnap.exists()){
		var arr = docSnap.data().cables
		var index = arr.findIndex(function(cables) {
			return cable.CableNumber == cables.CableNumber;
		  });
		  
		  arr[index] = cable;
		  const catagoryCol = collection(db,'uploadedCables')
		  updateDoc(doc(catagoryCol, props.user), {cables: arr}).then((err) => console.log(err))
		}else{
			console.log("No Document")
		}
		const get = getDoc(doc(db, "uploadedCables", props.user), (doc) => {
			setCables(doc.data().cables.map(v => ({...v, select:false})))
		  })
	  closeModal();
	  return get
 }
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
		 			{order.map(key => {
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
		  <div style={{marginLeft:10}}> 
	  <button
        className="approveCables"
        onClick={() => {
          ApproveCables();
        }}
      >
        Request Approvals
      </button>
	  </div>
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
            {tableOrder.map((header,index) => {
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

export default Cables;
