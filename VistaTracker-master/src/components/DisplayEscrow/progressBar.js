import React, {useState,useEffect } from 'react';
import { firebase } from '../../firebase/config';
import {StyleSheet,View,Text,} from 'react-native';
import ProgressCircle from 'react-native-progress-circle'
import Icon from 'react-native-vector-icons/FontAwesome5'
import { ProgressBar} from 'react-native-paper';



export default function Progress(props, {route, navigation}) {
    
  const[cards, setCards] = useState([]);
  const[progress, setProgress] = useState(0);
  const[prog, setProg] = useState(0);
  const[progcolor, setColor] = useState("#56ab2f");
  const[steps, setSteps] = useState(0);
  const[urgent, setUrgent] = useState(false);

  onEscrowPress = () => {
    props.navigation.navigate('Escrow');
}


    useEffect(() => {

      const subscriber = firebase.firestore().collection("escrow").doc(props.userID).onSnapshot(documentSnapshot => {
        var list =[]
        var prog = 0
        var progcirc = 0;
        var color = ""
        for(var i =0; i < documentSnapshot.data().escrow[props.index].cards.length; i++){
          if(documentSnapshot.data().escrow[props.index].cards[i].completed == true  && documentSnapshot.data().escrow[props.index].cards[i].show == true){
              prog += 1
              progcirc += 4.9
          }
          if(documentSnapshot.data().escrow[props.index].cards[i].urgent == true){
            color = "red"
            setUrgent(true)
          }
            list.push({
                completed: documentSnapshot.data().escrow[props.index].cards[i].completed,
                urgent: documentSnapshot.data().escrow[props.index].cards[i].urgent,
                show: documentSnapshot.data().escrow[props.index].cards[i].show,
            })
        }
            setCards(list);
            setProgress(prog/22);
            setSteps(prog);
            setColor(color);
            setProg(progcirc)
    })
    return () => subscriber();

},[],1)



if(props.AdminHome == true){
  return(
    <View style={{ justifyContent: 'center', alignItems: 'center'}}>
    <ProgressCircle
       percent={prog}
       radius={70}
       borderWidth={8.7}
       color= {progcolor}
       shadowColor="lightgrey"
       bgColor="white"
       outerCircleStyle={{marginTop:"5%",padding:10}} >
       <Icon style={styles.arrow} size={45} color="#56ab2f" name="house-user" />
   </ProgressCircle>
   </View>
  )
}else if(props.UserHomePage){
return (
<View> 
     <Text style={styles.SubHeader}>Steps Completed ({steps}/22)</Text>
    
 <ProgressBar progress={progress}  color={"#56ab2f"} style={{margin:0,height:8}}/> 
  {urgent ? 
     <Text style={styles.UrgHeader}>Action Needed</Text>
     :  <Text style={styles.OnTrackHeader}>You are on Track!</Text>}
</View>

)

}else{ 
return (
  <View style={{}}>
     <ProgressCircle
        percent={prog}
        radius={70}
        borderWidth={11}
        color={progcolor}
        shadowColor="lightgrey"
        bgColor="#f0f2f5"
        outerCircleStyle={{marginTop:"5%"}} >
        <Icon style={styles.arrow} size={40} color="#56ab2f" name="house-user" />
    </ProgressCircle>
    </View>
);
}


}

const styles = StyleSheet.create({
  container:{
        flexDirection: 'column',
        alignContent:'center',

  },
  item:{
    width: '50%'
  },
  progress:{
      marginLeft:0, 
  },
  SubHeader:{
    fontSize: 20,
    fontFamily: "Arial",
    fontWeight: "bold",
    color:"#56ab2f",
    marginBottom:'5%'
},
UrgHeader:{
  fontSize: 20,
  fontFamily: "Arial",
  fontWeight: "bold",
  color:"red",
  marginTop:'3%'
},
OnTrackHeader:{
  fontSize: 20,
  fontFamily: "Arial",
  fontWeight: "bold",
  color:"#56ab2f",
  marginTop:'3%'
},
  name:{
    fontSize: 20,
    fontFamily: "Arial",
    fontWeight: "bold",
    color:"#56ab2f",
    marginBottom:'0%'
},
})