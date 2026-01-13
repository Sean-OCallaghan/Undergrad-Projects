import { collection, getDoc,updateDoc,onSnapshot,doc} from "firebase/firestore";
import {db} from "../firebase/config"
export async function CheckCompatibility(cable, key){
    let returnBool = false;
    const  docSnap =  await getDoc(doc(db, "compatibility", "CableType"));
    var connectors = docSnap.data()[cable.CableType]
    if(connectors != undefined){
        for(var i = 0; i < connectors.length; i++){
            if(connectors[i] == cable.OriginConnType){
                returnBool = true;
            }
        }
    }
    return returnBool
}