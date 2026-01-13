import React, { useState, useEffect } from "react";
import {
  collection,
  getDoc,
  updateDoc,
  onSnapshot,
  deleteDoc,
  doc,
  setDoc,
  waitForPendingWrites,
} from "firebase/firestore";
import { db } from "../../firebase/config";
import Profile from "../../components/Profile";
import Navigation from "../../components/Navigation";
import APPROVESTATUS from "../../assets/approve.png";
import PENDINGSTATUS from "../../assets/pending.png";
import RETURNEDSTATUS from "../../assets/returned.png";
import REJECTEDSTATUS from "../../assets/rejected.png";

import ShowSentItems from "../../components/SentItems";
import "./styles.css";

const SentItems = (props) => {
  const [userHistory, setUserHistory] = useState([]);
  const [approved, setApproved] = useState(0);
  const [rejected, setRejected] = useState(0);
  const [pending, setPending] = useState(0);
  const [returned, setReturned] = useState(0);

  useEffect(() => {
    const docRef = onSnapshot(doc(db, "users", props.user), (doc) => {
      var approve = 0;
      var reject = 0;
      var returned = 0;
      var pending = 0;
      for (var i = 0; i < doc.data().history.length; i++) {
        if (doc.data().history[i].Status == "PENDING") {
          pending++;
        }
        if (doc.data().history[i].Status == "APPROVED") {
          approve++;
        }
        if (doc.data().history[i].Status == "REJECTED") {
          reject++;
        }
        if (doc.data().history[i].Status == "RETURNED") {
          returned++;
        }
      }
      setPending(pending);
      setApproved(approve);
      setReturned(returned);
      setRejected(reject);
    });
    return docRef;
  }, []);

  return (
    
    <main className="sentitems">
      
      <Navigation className="dashboard_sidebar" />

      <Profile className="dashboard_navbar" user={props.userInfo}/>
      
      <section className="sentitems_container">

        <div className="statusbar_background"></div>

        

        <div className="statusbar_approved">Approved</div>

        <div className="statusbar_pending">Pending</div>

        <div className="statusbar_rejected">Rejected</div>

        <div>
          <img
            src={APPROVESTATUS}
            className="statusbar_approved_icon"
            alt="approve status"
          />
        </div>

        <div>
          <img
            src={PENDINGSTATUS}
            className="statusbar_pending_icon"
            alt="pending status"
          />
        </div>

        <div>
          <img
            src={RETURNEDSTATUS}
            className="statusbar_returned_icon"
            alt="returned status"
          />
        </div>

        <div>
          <img
            src={REJECTEDSTATUS}
            className="statusbar_rejected_icon"
            alt="returned status"
          />
        </div>

        <div className="statusbar_approve_number">{approved}</div>

        <div className="statusbar_pending_number">{pending}</div>

        <div className="statusbar_returned_number">{returned}</div>

        <div className="statusbar_rejected_number">{rejected}</div>
        <ShowSentItems user={props.user} />
      </section>
    </main>
  );
};

export default SentItems;
