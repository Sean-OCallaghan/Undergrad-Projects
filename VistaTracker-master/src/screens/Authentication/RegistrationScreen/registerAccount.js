import { firebase } from '../../../firebase/config'
import escrow from './escrowList';


export function AddUserToCommunity(name,uid,community){
    const user = {
        name:name,
        id:uid,
    }
    firebase.firestore().collection("communities").doc(community).get().then((document) => {
        var array = document.data().clients
        array.push(user)
        firebase.firestore().collection("communities").doc(community).update({clients: array}).catch((error)=> console.log(error))
      })
}
export function AddUserToAgent(name,uid,agent){
    const user = {
        name:name,
        id:uid,
    }
    firebase.firestore().collection("users").doc(agent).get().then((document) => {
        var array = document.data().clients
        array.push(user)
        firebase.firestore().collection("users").doc(agent).update({clients: array}).catch((error)=> console.log(error))
      })
}
export function AddTCToCommunity(name,uid,community){
    const user = {
        name:name,
        id:uid,
    }
    firebase.firestore().collection("communities").doc(community).get().then((document) => {
        var array = document.data().TC
        array.push(user)
        firebase.firestore().collection("communities").doc(community).update({TC: array}).catch((error)=> console.log(error))
      })
}
export function AddAgentToCommunity(name,uid,community){
    const user = {
        name:name,
        id:uid,
    }
    firebase.firestore().collection("communities").doc(community).get().then((document) => {
        var array = document.data().agents
        array.push(user)
        firebase.firestore().collection("communities").doc(community).update({agents: array}).catch((error)=> console.log(error))
      })
}

export function registerBrokerAccount(community,user){
    var data;
        firebase
            .auth()
            .createUserWithEmailAndPassword(user.email, user.password)
            .then((response) => {
                const uid = response.user.uid
                 data = {
                    id: uid,
                    email: user.email,
                    name: user.name,
                    phone: user.phone,
                    type: "broker",
                    notificationToken:'',
                    clients: [],
                    archive:[],
                    publicAccessCode: community.publicAccessCode,
                    agentPasswordCode: community.agentPasswordCode
                };
                const brokerCommunityData={
                    agentLimit: community.agentLimit,
                    agents: [
                        {
                          id: uid,
                          name: user.name
                        }
                    ],
                    clients:[],
                    archive:[],
                    TC:[],
                    publicAccessCode: community.publicAccessCode,
                    agentPasswordCode: community.agentPasswordCode,
                    companyName: community.companyName,
                    brokerName: user.name,
                    brokerEmail: user.email
                }
                
              const usersRef = firebase.firestore().collection('users')
              const notificationRef = firebase.firestore().collection('notifications')
              const communityRef = firebase.firestore().collection('communities')

              usersRef.doc(uid).set(data)
              notificationRef.doc(uid).set({notificationToken:"", notifications:[]})
              communityRef.doc(uid).set(brokerCommunityData)

            })
            .catch((error) => {
                alert(error)
        });
}
export function registerAgentAccount(community,user){
    var data;
        firebase
            .auth()
            .createUserWithEmailAndPassword(user.email, user.password)
            .then((response) => {
                const uid = response.user.uid
                 data = {
                    id: uid,
                    email: user.email,
                    name: user.name,
                    phone: user.phone,
                    type: "agent",
                    notificationToken:'',
                    clients: [],
                    archive:[],
                    community:community
                }
              const usersRef = firebase.firestore().collection('users')
              const notificationRef = firebase.firestore().collection('notifications')
              const communityRef = firebase.firestore().collection('communities')

              usersRef.doc(uid).set(data)
              notificationRef.doc(uid).set({notificationToken:"", notifications:[]})
          
              AddAgentToCommunity(user.name,uid,community)

            })
            .catch((error) => {
                alert(error)
        });
}

export function registerTCAccount(community,user){
    var data;
        firebase
            .auth()
            .createUserWithEmailAndPassword(user.email, user.password)
            .then((response) => {
                const uid = response.user.uid
                 data = {
                    id: uid,
                    email: user.email,
                    name: user.name,
                    phone: user.phone,
                    type: "TC",
                    notificationToken:'',
                    clients: [],
                    archive:[],
                    community:community
                }
              const usersRef = firebase.firestore().collection('users')
              const notificationRef = firebase.firestore().collection('notifications')

              usersRef.doc(uid).set(data)
              notificationRef.doc(uid).set({notificationToken:"", notifications:[]})
              AddTCToCommunity(user.name,uid,community)

            })
            .catch((error) => {
                alert(error)
        });
}



export function registerUserAccount(community,agent,user){
var data;
    firebase
        .auth()
        .createUserWithEmailAndPassword(user.email, user.password)
        .then((response) => {
            
            const uid = response.user.uid
             data = {
                id: uid,
                email:user.email,
                name:user.name,
                phone: user.phone,
                type: "user",
                notificationToken:'',
                community:community,
                agentID:agent,
            };
            const usersRef = firebase.firestore().collection('users')
            const escrowRef = firebase.firestore().collection('escrow')
            const notificationRef = firebase.firestore().collection('notifications')     
            escrowRef
             .doc(uid)
             .set({escrow:escrow})
          usersRef.doc(uid).set(data).catch((error) => { alert("error")});
          notificationRef.doc(uid).set({notificationToken:"", notifications:[]})

            AddUserToCommunity(user.name,uid,community);
            AddUserToAgent(user.name,uid,agent);


            
        })
        .catch((error)=> alert(error)).then(() => {
            firebase.firestore().collection("users").doc(agent).get().then((doc) => {
                sendPushNotification(doc.data().notificationToken,"VistaTracker","A New Client has Connected with you!")
            })
        })

}
      
       


async function sendPushNotification(expoPushToken,title,description) {
    const message = {
      to: expoPushToken,
      sound: 'default',
      title: title,
      body: description,
      data: { someData: 'goes here' },
    };
    console.log(message)
  
    await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Accept-encoding': 'gzip, deflate',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(message),
    });
  }



