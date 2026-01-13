import React, { useState } from "react";
import { db } from "../../firebase/config"
import { collection, getDoc,doc,setDoc,addDoc,updateDoc} from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import Navigation from "../../components/Navigation";
import Profile from "../../components/Profile";
import Papa from "papaparse";
import "./styles.css";
import CreateNewCables from "../../components/CreateNewCables/index"
import Modal from 'react-modal';
import {order} from "../../testData/order"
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
const defaultCable = {
      "Project":"",
      "Status": "New",
      "CableNumber": "",
      "FormalDevice Name": "",
      "FormalDevice": "",
      "CableFunction": "",
      "CableType": "",
      "Origin Loc": "",
      "Origin  Rack": "",
      "Origin  Side": "",
      "Origin  Ele": "",
      "Origin  Slot": "",
      "Origin  Conn #": "",
      "Origin  Pinlist": "",
      "Origin  Conn Type": "",
      "Origin  Station": "",
      "Origin  Ins": "",
      "Dest  Loc": "",
      "Dest  Rack": "",
      "Dest  Side": "",
      "Dest  Ele": "",
      "Dest  Slot": "",
      "Dest Conn #": "",
      "Dest  Pinlist": "",
      "Dest  Conn Type": "",
      "Dest  Station": "",
      "Dest  Ins": "",
      "Length": "",
      "Routing": "",
      "Revision": "",
      "Job #": "",
      "Drawing #": "",
      "Drawing  Title": "",
      "User  Id": "",
      "List Title": "",
      "Area Code": ""
}
const CreateNew = (props) => {
  const [cables, setCables] = useState([]); //REPLACE CAPTAR TEST WITH THE CORRECT JSON
  const [fileName, setFileName] = useState("");
  const navigate = useNavigate();
  const [modalIsOpen, setIsOpen] = useState(false);
  const [newCable, setNewCable] = useState(defaultCable);
  const [error,setError] = useState(false)
  function closeModal() {
	  setIsOpen(false);
  }
  const addNewCable = async (e) => {
    if(newCable.CableNumber == ""){
      setError(true)
      return;
    }else{
      setError(false)
    setCables(cables => ([newCable,...cables]))

    setNewCable({
      "Project":"",
      "Status": "New",
      "CableNumber": "",
      "FormalDevice Name": "",
      "FormalDevice": "",
      "CableFunction": "",
      "CableType": "",
      "Origin Loc": "",
      "Origin  Rack": "",
      "Origin  Side": "",
      "Origin  Ele": "",
      "Origin  Slot": "",
      "Origin  Conn #": "",
      "Origin  Pinlist": "",
      "Origin  Conn Type": "",
      "Origin  Station": "",
      "Origin  Ins": "",
      "Dest  Loc": "",
      "Dest  Rack": "",
      "Dest  Side": "",
      "Dest  Ele": "",
      "Dest  Slot": "",
      "Dest Conn #": "",
      "Dest  Pinlist": "",
      "Dest  Conn Type": "",
      "Dest  Station": "",
      "Dest  Ins": "",
      "Length": "",
      "Routing": "",
      "Revision": "",
      "Job #": "",
      "Drawing #": "",
      "Drawing  Title": "",
      "User  Id": "",
      "List Title": "",
      "Area Code": ""
})
    closeModal();
}
  }
  const handleSubmitUpdate = async (event, key) => {
    var  text = event.target.value;
    var cableTemp = newCable;
    cableTemp[key] = text;
    console.log(cableTemp)
  };
const openModalView = () => {
	setIsOpen(true);
}
  const onChange = (e) => {
    setFileName(e.target.files[0].name)
    const files = e.target.files;
    if (files) {
      Papa.parse(files[0], {
        header: true,
        complete: function (results) {
          const arr = results.data.filter((x) => x.CableNumber != "");
          setCables(cables => [...arr,...cables]);
        },
      });
    }
  };
  const onSubmitForm = async (e) => {
    console.log("What")
    e.preventDefault();
    if(cables != 0){ 
  const docRef = doc(db, "uploadedCables",props.user);
	const docSnap = await getDoc(docRef);
		var currentCables = docSnap.data().cables
    var newCurrentCables = currentCables
    var uploadedCables = cables;

    for(var i = 0; i < uploadedCables.length;i++){
      uploadedCables[i].UploaderUID = props.user
      uploadedCables[i].Editor = props.userInfo.name
    }
    const catagoryCol = collection(db,'uploadedCables')

    setDoc(doc(catagoryCol, props.user), {cables:cables.map(v => ({...v, Feedback:""}))});
    navigate('/dashboard');
    }else{
      console.log("IM OUT")
      return;
    }
  };
  return (
    <main className="createnew">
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
		 		<button className="buttonModalCables" type ="button" onClick={(e) => addNewCable(e)}>Create Cable</button> 
		 		</div>
		 		</section>
		 		<div className={"grid-container"}> 
		 		<div style={{margin:50}}>
		 			{order.map(key => {
             console.log()
		 				return (
		 			 	 <div className={"grid-container"}>
		 			<div className="grid-item">{key}:</div>
		 			<div className="grid-item">
           <input
		 			name="text"
		 			type="text"
           style={error && key == "CableNumber" ? {borderColor:"red"} : null}
		 			className={"input"}
		 			defaultValue={newCable[key]}
		 			onChange={(e) =>
		 				handleSubmitUpdate(e,key)
		 			}
		 		/>
		 		</div>
		 		</div>
		 				)
		 			})}
		 			</div>
		 </div> 
				
		       </Modal>
      <Navigation className="createnew_sidebar" />
      <Profile className="createnew_navbar" user={props.userInfo}/>

      <form className="createnew_container" onSubmit={(e) => onSubmitForm(e)}>
        <div className="createnew_container_section_file">
        <div className="createnew_container_section_file_title">
            SINGLE UPLOAD
            <button
            className="CreateCableButton"
            onClick={() => openModalView()}
            type="button"
          >
            Create Cable
          </button>
          </div>
          
          <div className="createnew_container_section_file_title">
            BULK UPLOAD
          </div>
          <label className="createnew_container_section_button">
            <input
            
              name="file"
              className="createnew_container_section_button"
              type="file"
              multiple
              onChange={onChange}
            /> Choose File
          </label>
          <div className="createnew_container_section_file_title">
            {fileName}
          </div>
        </div>
    
        {cables.length != 0 ? 
        <CreateNewCables cables={cables}/>
      : null}
      {cables.length != 0 ? 
        <div className="createnew_container_section_buttons">
          <Link to="/dashboard">
            <button className="createnew_container_section_cancel_button">
              Cancel
            </button>
          </Link>
          <button
            className="createnew_container_section_submit_button"
            type="submit"
          >
            SUBMIT
          </button>
        </div>
        :null}
      </form>
    </main>
  );
};

export default CreateNew;
