import React, { useState} from "react";
import "../CreateNewCables/styles.css";
import {CreateNewOrder,order} from "../../testData/order"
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
function CreateNewCables(props) {
  const [cables, setCables] = useState(props.cables);
  const [modalIsOpen, setIsOpen] = useState(false);
  const [modalCable, setModalCable] = useState({});
  console.log(props.cables)
  function closeModal() {
	setIsOpen(false);
	setModalCable({})
  }
const openModalView = (cable) => {
	setIsOpen(true);
	setModalCable(cable)
}
  return (
    <div className="CreateNewTableContainer">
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
		 		</section>
		 		<div className={"grid-container"}> 
		 		<div style={{margin:50}}>
		 			{order.map(key => {
		 				return (
		 			 	 <div className={"grid-container"}>
		 			<div class="grid-item">{key}:</div>
		 			<div class="grid-item">
		 			<p>{modalCable[key]}</p>
		 		</div>
		 		</div>
		 				)
		 			})}
		 			</div>
		 </div> 
				
		       </Modal>
		  <h1 className="TableTitle">Uploaded Cables</h1>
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
            {CreateNewOrder.map((header,index) => {
							return <th key={index}>{header}</th>;
							})}
          </tr>
        </thead>
        <tbody>
          <CablesRow
            cables={props.cables}
            setCables={setCables}
			openModalView={openModalView}
          />
        </tbody>
      </table>
	  </div>
	  </div>
    
  );
}

export default CreateNewCables;
