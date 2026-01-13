import React from "react";
import { Link, useLocation,useNavigate } from "react-router-dom";
import CompanyLogo from "../../assets/SLAC-simple-hires-removebg-preview.png";
import HomeIcon from "../../assets/home-icon.png";
import SendIcon from "../../assets/send-icon.png";
import CableIcon from "../../assets/list-icon.png";
import DocumentsIcon from "../../assets/file-icon.png";
import SettingsIcon from "../../assets/settings-icon.png";
import LogoutIcon from "../../assets/logout-icon.png";
import { handleSignOut } from "../../firebase/config";
import Modal from "react-modal"
import "./styles.css";
const customStyles = {
  overlay: {
    zIndex: '4'
  },
	content: {
	  top: '40%',
	  left: '55%',
	  right: 'auto',
	  marginRight: '-50%',
	  transform: 'translate(-50%, -50%)',
    borderRadius:20,
    height:252,
    width:698,
    backgroundColor:"#F6F9FC",
	},
  };
 
const Nav = (props) => {
  // create a break line
  const [modalIsOpen, setIsOpen] = React.useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  function closeModal() {
		setIsOpen(false);
	  }
    function openModal() {
      setIsOpen(true);
      }
  const BreakLine = () => {
    return <div className="break-line"></div>;
  };
const logout = () => {
  navigate("/")
  handleSignOut();
}
  return (
    <section className="navigation">
      
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={customStyles}
        contentLabel="Example Modal"
      >
        
        <p className="modal-text" style={{textAlign:"center"}} >Are you sure you want to Logout?</p>
        <div style={{textAlign:"center"}}>
        <button  style={{margin:20}}className="cancelButton" onClick={() => closeModal()}>Cancel</button>
        <button  style={{margin:20}}className="logoutButton" onClick={() => logout()}>Logout</button>
        </div>
        </Modal>
      <img src={CompanyLogo} className="navigation_logo" alt="company logo" />

      <Link to="/create-new">
        <button className="navigation_create-btn">Upload Cables</button>
      </Link>
      <div className="navigation_container">
        <h1 className="navigation_container_title">MY DESK</h1>
        <ul className="navigation_container_list">
          <li className="navigation_container_list_item">
            <img
              src={HomeIcon}
              className="navigation_container_list_item_icon"
              alt="homeIcon"
            />
            <div className="navigation_container_list_item_text">
              <Link to="/dashboard">Dashboard</Link>
              {pathname === "/dashboard" ? BreakLine() : null}
            </div>
          </li>
          <li className="navigation_container_list_item">
            <img
              src={SendIcon}
              className="navigation_container_list_item_icon"
              alt="sendIcon"
            />
            <div className="navigation_container_list_item_text">
              <Link to="/sent-items">Sent Items</Link>
              {pathname === "/sent-items" ? BreakLine() : null}
            </div>
          </li>
          <li className="navigation_container_list_item">
            <img
              src={CableIcon}
              className="navigation_container_list_item_icon"
              alt="cableIcon"
            />
            <div className="navigation_container_list_item_text">
              <Link to={{pathname:"/cable-listing",state:{user:props.user}}} >Cable Listing</Link>
              {pathname === "/cable-listing" ? BreakLine() : null}
            </div>
          </li>
          <li className="navigation_container_list_item">
            <img
              src={DocumentsIcon}
              className="navigation_container_list_item_icon"
              alt="documentsIcon"
            />
            <div className="navigation_container_list_item_text">
              <Link to="/projects">Projects</Link>
              {pathname === "/projects" || pathname ==="/project-dashboard" ? BreakLine() : null}
            </div>
          </li>
        </ul>
        <h1 className="navigation_container_title">ACCOUNT</h1>
        <ul className="navigation_container_list">
          <li className="navigation_container_list_item">
            <img
              src={LogoutIcon}
              className="navigation_container_list_item_icon"
              alt="logoutIcon"
            />
            <div className="navigation_container_list_item_text">

            

              <p className = "navigation_container_list_item_text2" onClick={() => openModal()} >Logout</p>
              {pathname === "/logout" ? BreakLine() : null}

            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Nav;
