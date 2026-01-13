import { Alert } from 'react-native';
import { firebase } from '../../firebase/config'

export function archiveUser(agentID, clientID, communityID){
   
    // agent
    Alert
    firebase.firestore().collection("users").doc(agentID).get().then((doc) => {
        var index;
        for(var i = 0; i < doc.data().clients.length; i++){
            if(doc.data().clients[i].id == clientID){
                console.log(i)
                var arrayClients = doc.data().clients
                var arrayArchive = doc.data().archive
                arrayArchive.push(doc.data().clients[i])
                arrayClients.splice(i,1)

                firebase.firestore().collection("users").doc(agentID).update({clients: arrayClients,archive: arrayArchive}).catch((error)=> console.log(error))
                return;
            }
        }
    })
    // community
    if(communityID == undefined){
        firebase.firestore().collection("communities").doc(agentID).get().then((doc) => {
            var index;
            for(var i = 0; i < doc.data().clients.length; i++){
                if(doc.data().clients[i].id == clientID){
                    console.log(i)
                    var arrayClients = doc.data().clients
                    var arrayArchive = doc.data().archive
                    arrayArchive.push(doc.data().clients[i])
                    arrayClients.splice(i,1)
    
                    firebase.firestore().collection("communities").doc(agentID).update({clients: arrayClients,archive: arrayArchive}).catch((error)=> console.log(error))
                    return;
                }
            }
        })
    }else{
        firebase.firestore().collection("communities").doc(communityID).get().then((doc) => {
            var index;
            for(var i = 0; i < doc.data().clients.length; i++){
                if(doc.data().clients[i].id == clientID){
                    console.log(i)
                    var arrayClients = doc.data().clients
                    var arrayArchive = doc.data().archive
                    arrayArchive.push(doc.data().clients[i])
                    arrayClients.splice(i,1)
    
                    firebase.firestore().collection("communities").doc(communityID).update({clients: arrayClients,archive: arrayArchive}).catch((error)=> console.log(error))
                    return;
                }
            }
        })
    }
}

export function activateUser(agentID, clientID, communityID){
   
    // agent
    Alert
    firebase.firestore().collection("users").doc(agentID).get().then((doc) => {
        var index;
        for(var i = 0; i < doc.data().archive.length; i++){
            if(doc.data().archive[i].id == clientID){
                var arrayClients = doc.data().clients
                var arrayArchive = doc.data().archive
                arrayClients.push(doc.data().archive[i])
                arrayArchive.splice(i,1)

                firebase.firestore().collection("users").doc(agentID).update({clients: arrayClients,archive: arrayArchive}).catch((error)=> console.log(error))
                return;
            }
        }
    })
    // community
    if(communityID == undefined){
        firebase.firestore().collection("communities").doc(agentID).get().then((doc) => {
            var index;
            for(var i = 0; i < doc.data().archive.length; i++){
                if(doc.data().archive[i].id == clientID){
                    
                    var arrayClients = doc.data().clients
                    var arrayArchive = doc.data().archive
                    arrayClients.push(doc.data().archive[i])
                    arrayArchive.splice(i,1)
    
                    firebase.firestore().collection("communities").doc(agentID).update({clients: arrayClients,archive: arrayArchive}).catch((error)=> console.log(error))
                    return;
                }
            }
        })
    }else{
        firebase.firestore().collection("communities").doc(communityID).get().then((doc) => {
            var index;
            for(var i = 0; i < doc.data().archive.length; i++){
                if(doc.data().archive[i].id == clientID){
                    
                    var arrayClients = doc.data().clients
                    var arrayArchive = doc.data().archive
                    arrayClients.push(doc.data().archive[i])
                    arrayArchive.splice(i,1)
    
                    firebase.firestore().collection("communities").doc(communityID).update({clients: arrayClients,archive: arrayArchive}).catch((error)=> console.log(error))
                    return;
                }
            }
        })
    }
}