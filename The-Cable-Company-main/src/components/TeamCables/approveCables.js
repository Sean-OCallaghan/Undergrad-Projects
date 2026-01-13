import { db } from "../../firebase/config"
import { collection, getDoc,doc,setDoc,addDoc,updateDoc} from "firebase/firestore";
export const submitForApproval = async (approveCables,user) =>{
//////////////////////////////////PUSH TO PROJECT TO BE APPROVED///////////////////////////////////////////////////////
for(var i  = 0;i<approveCables.length; i++){
	const docRef = doc(db, "projects", approveCables[i].Project);
	const docSnap = await getDoc(docRef);
		var arr = docSnap.data().cables
		Array.prototype.push.apply(arr,[approveCables[i]]); 
		setDoc(docRef, {cables: arr}).then((err) => console.log(err))
}

///////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////// //CHANGE STATUS FOR USER THAT SUBMITTED CABLE////////////////////
			const uploadedRef = doc(db, "uploadedCables", user);
			const uploadedSnap = await getDoc(uploadedRef);
				var arr = uploadedSnap.data().cables
				console.log(arr)
			for(var i = 0; i < approveCables.length;i++){
				var index = arr.findIndex(function(cables) {
					return approveCables[i].CableNumber == cables.CableNumber;
				  });
				  arr.splice(index,1)
			}
			const catagoryCol = collection(db,'uploadedCables')
				  updateDoc(doc(catagoryCol, user), {cables: arr})
			
	//////////////////////////////////////////// //CHANGE STATUS FOR USER THAT SUBMITTED CABLE////////////////////

			const historySnap = await getDoc(doc(db, "users", user));
			var historyArr = historySnap.data().history
			var arrApprove = approveCables;
			for(var i = 0; i < approveCables.length;i++){
				  arrApprove[i].Status = "PENDING";
				  arrApprove[i].Approver = "Santosh";
				  arrApprove[i].Date = new Date().getTime();
			}
			Array.prototype.push.apply(historyArr,arrApprove); 
	
				  updateDoc(doc(collection(db,'users'), user), {history: historyArr})

}

export const submitForApprovalFromRejection = async (cable,user) =>{
	
	////////////////////////////////PUSH TO PROJECT TO BE APPROVED///////////////////////////////////////////////////////
		const docRef = doc(db, "projects", cable.Project);
		const docSnap = await getDoc(docRef);
			var arr = docSnap.data().cables
			Array.prototype.push.apply(arr,[cable]); 
			setDoc(docRef, {cables: arr}).then((err) => console.log(err))
	
	
	///////////////////////////////////////////////////////////////////////////////////
	
				
		//////////////////////////////////////////// //CHANGE STATUS FOR USER THAT SUBMITTED CABLE////////////////////
	
				const historySnap = await getDoc(doc(db, "users", user));
				var historyArr = historySnap.data().history
				
					var index = historyArr.findIndex(function(cables) {
						return cable.CableNumber == cables.CableNumber;
					  });
					  historyArr[index].Status = "PENDING";
					  
					  historyArr[index].Date = new Date().getTime();
			
		
					  updateDoc(doc(collection(db,'users'), user), {history: historyArr})
	
	}