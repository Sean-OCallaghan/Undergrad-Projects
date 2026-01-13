import React, { useEffect,useState} from 'react';
import { firebase } from '../../firebase/config';
import { StyleSheet, Text, View,Button,TouchableOpacity,Alert,Dimensions,ScrollView} from 'react-native';
import { formatNumber } from 'react-native-currency-input';
export default function DisplayBrokerAnalytics(props) {



  const[analytics,setAnalytics] = useState({activeEscrows: 0,
    pendingEscrows: 0,
    totalIncome: 0,
    totalIncomeCommission: 0})
    const[clients,setClients] = useState([])

// console.log(clients)
useEffect(() => {

   firebase.firestore().collection("communities").doc(props.user.id).get().then((doc) => {
      var arr = doc.data().clients.map(function (obj){
          return obj.id
      });
    return arr;
  }).then((res) => {
  const subscriber = firebase.firestore().collection("escrow")
   .where(firebase.firestore.FieldPath.documentId(),'in',res).onSnapshot((snapshot) => {
    let countActiveEscrows = 0;
    let countPendingEscrows = 0;
    let totalIncome = 0;
    let totalIncomeCommission = 0;
    snapshot.forEach((doc) => {
      if (doc.data().escrow != undefined) {
        for (let i = 0; i < doc.data().escrow.length; i++) {
          if (doc.data().escrow[i].escrowStart === true) {
            countActiveEscrows = countActiveEscrows + 1;
            totalIncome = totalIncome + doc.data().escrow[i].price;
            totalIncomeCommission = totalIncomeCommission + (doc.data().escrow[i].price * doc.data().escrow[i].commission);
          } else {
            countPendingEscrows = countPendingEscrows + 1;
          }
        }
      }
    });
    let arr = {
      activeEscrows: countActiveEscrows,
      pendingEscrows: countPendingEscrows,
      totalIncome: totalIncome,
      totalIncomeCommission: totalIncomeCommission
    }
    setAnalytics(arr)

    return subscriber;

  });
})
},[]);

const formattedTotal = formatNumber(analytics.totalIncome, {
  separator: ',',
  prefix: '$',
  delimiter: ',',
  signPosition: 'beforePrefix',
})
const formattedCommission = formatNumber(analytics.totalIncomeCommission, {
  separator: ',',
  prefix: '$',
  delimiter: ',',
  signPosition: 'beforePrefix',
})

  return(

<View> 

<ScrollView>
 <View style={{justifyContent:'center',alignItems:'center',
flexWrap: 'wrap',
flexDirection: 'row'}}>
       <View style={styling.containerStyle}><Text style={styling.subtitle}>Active Trackers</Text><Text style={styling.count}>{analytics.activeEscrows}</Text></View>
       <View style={styling.containerStyle}><Text style={styling.subtitle}>Pending Trackers</Text><Text style={styling.count}>{analytics.pendingEscrows}</Text></View>
       </View> 

<View style={{justifyContent:'center',alignItems:'center',flexDirection: 'col',marginBottom:20,marginTop:20}}>

<Text style={styling.title}>Total Purchase Prices</Text>
<Text style={styling.count}>{formattedTotal}</Text>
</View> 

<View style={{justifyContent:'center',alignItems:'center',flexDirection: 'col'}}>
<Text style={styling.title}>Total Commission</Text>
<Text style={styling.count}>{formattedCommission}</Text>
</View> 
 </ScrollView>

</View>
  )
            }
            

  


const styling = StyleSheet.create({
  subtitle:{
    textAlign:"center",
    fontSize: 20,
    fontFamily: "Arial-BoldMT",
    color:"#56ab2f",
    fontWeight: "bold",
    padding:12,
},
count:{
  fontSize: 50,
  color:"#56ab2f",
  fontWeight: "bold",
  padding:12,
},
containerStyle: {
    borderRadius:10,
    alignItems:"center"
},
  analytics: {
    flexDirection:"row",
    marginBottom:10,
    marginTop:5
  },
  title:{
    fontWeight: "bold",
    color:"#56ab2f",
    fontSize:20,
  },
  gridView: {
    marginTop: 10,
    flex: 1,
  },
  itemContainer: {
    justifyContent: 'flex-end',
    borderRadius: 5,
    padding: 10,
    height: 150,
  },
  itemName: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  itemCode: {
    fontWeight: '600',
    fontSize: 12,
    color: '#fff',
  },
});