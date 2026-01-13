import React,{useState,useEffect} from "react";

import Notification from "../../assets/notification.svg";
import ProfileIcon from "../../assets/profile-icon-john.png";

import "./styles.css";

const Profile = (props) => {
  console.log(props.user)
  const [user, setUser] = useState(0);
  useEffect(() => {
    const loggedInUser = localStorage.getItem("user");
    const loggedInAdmin = localStorage.getItem("admin");
    if (loggedInUser) {
      const foundUser = JSON.parse(loggedInUser);
      console.log(foundUser)
      setUser(foundUser);
    }
    if (loggedInAdmin) {
      const foundUser = JSON.parse(loggedInAdmin);
      console.log(foundUser)
      setUser(foundUser);
    }
  }, []);


  return (
    <section className="profile">
      <div className="profile_welcome">
Hi {props.user.name}, here's the current update of your dashboard
      </div>
      <div className="profile_tools">
        <img
          src={Notification}
          className="profile_tools_notification-icon "
          alt="notifications"
        />
        <img
          src={ProfileIcon}
          className="profile_tools_profile-img"
          alt="profile"
        />
        <div className="profile_tools_username">{props.user.name}</div>
      </div>
    </section>
  );
};

export default Profile;
