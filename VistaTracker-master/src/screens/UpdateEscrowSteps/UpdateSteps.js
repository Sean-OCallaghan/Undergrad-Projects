import React, {useState} from "react";
import { firebase } from '../../firebase/config';
import { StyleSheet, Modal, Text, View,TextInput,TouchableOpacity,Switch,ScrollView,Animated,Input} from 'react-native';
import styles from "../../screens/Authentication/RegistrationScreen/styles"
import {Calendar} from 'react-native-calendars';
import SwitchSelector from "react-native-switch-selector";

export default function UpdateEscrowStep(props){
    const [notify, setNotify] = useState(null)
    const [modalVisible, setModalVisible] = useState(false);
    const [title,setTitle] = React.useState(props.route.params.cards[props.route.params.step].title)
    const [comment,setComment] = React.useState(props.route.params.cards[props.route.params.step].comment)
    const [officer,setOfficer] = React.useState(props.route.params.cards[props.route.params.step].officer)
    const [description, setDescription] = React.useState(props.route.params.cards[props.route.params.step].description)
    const [date, setDate] = React.useState(props.route.params.cards[props.route.params.step].date)
    const [urgent, setUrgent] = React.useState(props.route.params.cards[props.route.params.step].urgent)
    const [show, setShow] = React.useState(props.route.params.cards[props.route.params.step].show)
    const [completion, setCompletion] = useState(props.route.params.cards[props.route.params.step].completed)
    const options = [
      { label: "No", value: false },
      { label: "Yes", value: true },
    ];
    var compPos = 0;
    var urgentPos = 0;
    var showPos = 1;
    if(completion == true){
        compPos = 1;
    }else{
        compPos = 0;
    }

    if(urgent == true){
        urgentPos = 1;
    }else{
        urgentPos = 0;
    }

    if(show == true){
        showPos = 1;
    }else{
        showPos = 0;
    }    
    

    function updateCard(){     
        const card = {
            title: title,
            description: description,
            date: date,
            completed: completion,
            show: show,
            urgent:urgent,
            officer:officer,
            notify:notify,
            index:props.route.params.step,
            comment:comment
        }

       

    props.route.params.escrow.escrow[props.route.params.escrowIndex].cards[props.route.params.step] = card;       
    updateCards(props.route.params.escrow)
    props.route.params.navigation.navigate("UpdateCards")
    }
    async function sendPushNotification(expoPushToken,title,description) {
        const message = {
          to: expoPushToken,
          sound: 'default',
          title: title,
          body: description,
          data: { someData: 'goes here' },
        };
      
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
function updateCards(card){
    if(props.route.params.notificationToken != ""){ 
    if(card.escrow[props.route.params.escrowIndex].cards[props.route.params.step].urgent == true){
        sendPushNotification(props.route.params.notificationToken,'Action Required',card.escrow[props.route.params.escrowIndex].cards[props.route.params.step].title)
    }
    if(card.escrow[props.route.params.escrowIndex].cards[props.route.params.step].completed == true){
        sendPushNotification(props.route.params.notificationToken,'Completed',card.escrow[props.route.params.escrowIndex].cards[props.route.params.step].title)
    }
    
}
    firebase.firestore().collection('escrow').doc(props.route.params.userID).update({escrow: card.escrow}).catch((error)=> console.log(error))
}
    return (
        <ScrollView>
          <View style={style.modalView}>
           <View style={{marginBottom:20}}>
            <View style={styles.buttonGroup}>
            <View style={{flexDirection:"row",justifyContent:'space-between',paddingBottom:10}}> 
            <Text style={{fontSize:20}}>Completed?</Text>
            <SwitchSelector
style={{width:100,borderWidth:1, borderRadius:5,borderColor:"#56ab2f"}}
  options={options}
  initial={compPos}
  borderRadius={5}
  textColor={"black"}
  selectedColor={"white"}
  buttonColor={"#56ab2f"}
  borderColor={"#56ab2f"}
  onPress={value =>  {
      if(value == true){
      setCompletion(value)
      }
      if(value == false){
        setCompletion(value)
      }
  }}
/>
              </View>
              <View style={{flexDirection:"row",justifyContent:'space-between',paddingBottom:10}}> 
            <Text style={{fontSize:20}}>Urgent?</Text>
            <SwitchSelector
style={{width:100,borderWidth:1, borderRadius:5,borderColor:"#56ab2f"}}
  options={options}
  initial={urgentPos}
  borderRadius={5}
  textColor={"black"} //'#7a44cf'
  selectedColor={"white"}
  buttonColor={"#56ab2f"}
  borderColor={"#56ab2f"}
  onPress={value =>  {
      if(value == true){
      setUrgent(value)
      }
      if(value == false){
        setUrgent(value)
      }
  }}
/>
              </View>
              <View style={{flexDirection:"row",justifyContent:'space-between'}}> 
            <Text style={{fontSize:20}}>Show?</Text>
            <SwitchSelector
style={{width:100,borderWidth:1, borderRadius:5,borderColor:"#56ab2f"}}
  options={options}
  initial={showPos}
  borderRadius={5}
  textColor={"black"} //'#7a44cf'
  selectedColor={"white"}
  buttonColor={"#56ab2f"}
  borderColor={"#56ab2f"}
  onPress={value =>  {
      if(value == true){
      setShow(value)
      
      }
      if(value == false){
        setShow(value)
    
      }
  }}
/>
              </View>
             
              
              </View>
              </View>
              <View style={{borderRadius:10,borderColor:"grey",borderWidth:1,marginTop:10,marginBottom:10}}> 
           <TextInput style={style.input}  placeholder={"Change/Add Comment"}  onChangeText={text=> setComment(text)}/>
           </View>
           <View style={{borderRadius:10,borderColor:"grey",borderWidth:1,marginTop:10,marginBottom:10}}> 
           <TextInput style={style.input}  placeholder={"Change/Add Description"}  onChangeText={text=> setDescription(text)}/>
           </View>




              <TouchableOpacity
        style={[style.button, style.buttonOpen]}
        onPress={() => setModalVisible(true)}
      >
        {date != "" ? 
        <View style={{alignItems:"center"}}> 
        <Text style ={style.textStyle}>{"Date: " + new Date(date).toDateString()}</Text></View>
        :  <Text style={style.textStyle}>Attach a Date?</Text>}
       
      </TouchableOpacity>
                       
             
           </View>
           <TouchableOpacity
                    style={styles.button}
                    onPress={() => updateCard()}>
                    <Text style={styles.buttonTitle}>Update</Text>
                </TouchableOpacity>



                <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModalVisible(!modalVisible);
        }}
      >
        <View style={style.centeredView}>
          <View style={style.modalView}>
          <Calendar
 
 onDayPress={(day) => {setDate(day.timestamp + 86400000), setModalVisible(!modalVisible);}}
 onDayLongPress={(day) => {console.log('selected day', day)}}
 onMonthChange={(month) => {console.log('month changed', month)}}
 onPressArrowLeft={subtractMonth => subtractMonth()}
 onPressArrowRight={addMonth => addMonth()}
 enableSwipeMonths={true}
 hideExtraDays={true}
 theme={{
  selectedDayBackgroundColor: '#56ab2f',
  todayTextColor: '#00adf5',
  dayTextColor: '#2d4150',
  textDisabledColor: '#d9e1e8',
  arrowColor: '#56ab2f',
  textDayFontWeight: '300',
  
 
}}

/>
<View style={{flexDirection:"row",justifyContent:"center"}}> 
<TouchableOpacity
              style={[style.button, style.buttonClose]}
              onPress={() => {setModalVisible(!modalVisible), setDate("")}}
            >
              <Text style={style.textStyle}>No Date</Text>
            </TouchableOpacity>
           
            </View>
          </View>
        </View>
      </Modal>
           </ScrollView>
    )
}


const style = StyleSheet.create({
    SwitchSelector: {
        marginTop:"7%"
    },
    input: {
      height: 10,
      borderRadius: 5,
      overflow: 'hidden',
      backgroundColor: 'green',
      marginTop: 50,
      marginBottom: 10,
      marginLeft: 30,
      marginRight: 30,
      paddingLeft: 16
  },
    buttonGroup:{
        flexDirection:"row",
        margin:20,
    },
    completed:{
        backgroundColor:"green"

    },
    buttonGrey:{
        backgroundColor:"grey",
    },
    urgent:{
        backgroundColor:"red",
    },
    inputTitle:{
        marginRight:10,
        fontSize: 25
    },
    card:{
        borderRadius:10
    },
    updateButton:{
        marginLeft:100
    },
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 22
      },
      modalView: {
        margin: 20,
        backgroundColor: "white",
        borderRadius: 20,
        padding: 35,
        // alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
      },
      button: {
        borderRadius: 10,
        padding: 10,
        margin:10,
      },
      buttonOpen: {
        backgroundColor: "#56ab2f",
      },
      buttonClose: {
        backgroundColor: "#56ab2f",
        marginTop: 10
      },
      textStyle: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center"
      },
      modalText: {
        marginBottom: 15,
        textAlign: "center"
      },
      input: {
        borderRadius: 5,
        overflow: 'hidden',
        marginTop: 10,
        marginBottom: 10,
        paddingLeft: 16
      },
})
