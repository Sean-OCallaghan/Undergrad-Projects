import React, {useState,useRef,useEffect} from "react";
import { firebase } from '../../firebase/config';
import { StyleSheet, Modal, Text, View,TextInput,TouchableOpacity,Switch,ScrollView,Animated,Input} from 'react-native';
import styles from "../../../masterStyling"
import Icon from 'react-native-vector-icons/Feather';
import IconClose from 'react-native-vector-icons/AntDesign';
import IconBack from 'react-native-vector-icons/Ionicons';
import Container from "../../../Container";
import SwitchSelector from "react-native-switch-selector";
import { Calendar} from 'react-native-calendars';

export function DataInput(props){
    const [title,setTitle] = React.useState(props.route.params.cards[props.route.params.index].title)
    const [officer,setOfficer] = React.useState(props.route.params.cards[props.route.params.index].officer)
    const [description, setDescription] = React.useState(props.route.params.cards[props.route.params.index].description)
    const [date, setDate] = React.useState(props.route.params.cards[props.route.params.index].date)
    const [urgent, setUrgent] = React.useState(props.route.params.cards[props.route.params.index].urgent)
    const [show, setShow] = React.useState(props.route.params.cards[props.route.params.index].show)
    const [completion, setCompletion] = useState(props.route.params.cards[props.route.params.index].completed)
    const [notify, setNotify] = useState(null)
    const [NotifyVisible, setNotifyVisible] = useState(false);
    const [WhoNotify, setWhoNotify] = useState(false);
    const[NotifyDescription, setNotifyDescription] = useState(null)
    const [notifyTC, setNotifyTC] = useState(false)
    const [notifyBroker, setNotifyBroker] = useState(false)
    const [notifyAgent, setNotifyAgent] = useState(false)
    const [notifyClient, setNotifyClient] = useState(false)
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
    const options = [
        { label: "No", value: false },
        { label: "Yes", value: true },
      ];

      const CheckBeforeNext = () => {  
        if (notifyTC == false && notifyClient == false && notifyAgent == false && notifyBroker == false) {
            alert("Please Choose Who to Notify")
            return
        }
        if (NotifyDescription == null) {
          alert("Please Provide a Description")
          return
        }
       setWhoNotify(!WhoNotify)
  }
      const Notify = () => {
        const temp = {
          description: NotifyDescription,
          sendDate: notify,
          seen: false,
          dateSent: new Date().getTime(),
          senderToken:  props.route.params.agent,
          title: props.route.params.cards[props.route.params.index].title,
          NotifyTC: notifyTC,
          NotifyAgent: notifyAgent,
          NotifyClient: notifyClient,
          NotifyBroker: notifyBroker,
        }
        
        if(notifyTC == true){ 
          firebase.firestore().collection('notifications').doc(props.route.params.TC).get().then((document) => {
            var array = document.data().notifications
            array.push(temp)
            firebase.firestore().collection('notifications').doc(props.route.params.TC).set({notifications: array}).catch((error)=> console.log(error))
            firebase.firestore().collection('users').doc(props.route.params.TC).get().then((doc) => {
              sendPushNotification(doc.data().notificationToken,'You have a new Notification',"VistaTracker")
            })
          })
          
        }
        if(notifyAgent == true){
          firebase.firestore().collection('notifications').doc(props.route.params.agent).get().then((doc) => {
            var array = document.data().notifications
            array.push(temp)          
            firebase.firestore().collection('notifications').doc(props.route.params.agent).set({notifications: array}).catch((error)=> console.log(error))
            firebase.firestore().collection('users').doc(props.route.params.agent).get().then((doc) => {
              console.log("Notification Sent")
              sendPushNotification(doc.data().notificationToken,'You have a new Notification',"VistaTracker")
            })

          })
        }
        if(notifyClient == true){
          firebase.firestore().collection('notifications').doc(props.route.params.userID).get().then((document) => {
            var array = document.data().notifications
            array.push(temp)
            firebase.firestore().collection('notifications').doc(props.route.params.userID).set({notifications: array}).catch((error)=> console.log(error))
            firebase.firestore().collection('users').doc(props.route.params.userID).get().then((doc) => {
              sendPushNotification(doc.data().notificationToken,'You have a new Notification',"VistaTracker")
            })

          })
        }
        if(notifyBroker == true){
          firebase.firestore().collection('notifications').doc(props.route.params.community).get().then((document) => {
            var array = document.data().notifications
            array.push(temp)
            firebase.firestore().collection('notifications').doc(props.route.params.community).set({notifications: array}).catch((error)=> console.log(error))
            firebase.firestore().collection('users').doc(props.route.params.community).get().then((document) => {
              sendPushNotification(doc.data().notificationToken,'You have a new Notification',"VistaTracker")
            })

          })
        }

      
setNotifyTC(false)
setNotifyAgent(false)
setNotifyClient(false)
setNotifyBroker(false)
setNotifyVisible(!NotifyVisible)
setNotifyDescription(null)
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
        }

       

    props.route.params.escrow.escrow[props.route.params.escrowIndex].cards[props.route.params.index] = card;       
    updateCards(props.route.params.escrow)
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
function updateCards(card){
    if(props.route.params.notificationToken != ""){ 
    if(card.escrow[props.route.params.escrowIndex].cards[props.route.params.index].urgent == true){
        sendPushNotification(props.route.params.notificationToken,'Action Required',card.escrow[props.route.params.escrowIndex].cards[props.route.params.index].title)
    }
    if(card.escrow[props.route.params.escrowIndex].cards[props.route.params.index].completed == true){
        sendPushNotification(props.route.params.notificationToken,'Completed',card.escrow[props.route.params.escrowIndex].cards[props.route.params.index].title)
    }
    
}
    firebase.firestore().collection('escrow').doc(props.route.params.userID).update({escrow: card.escrow}).catch((error)=> console.log(error))
}
    return (
      <Container>
        <View>
           <TextInput style={style.input}  placeholder={"Comment"}  onChangeText={text=> setDate(text)}/>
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
              <View style={{flexDirection:"row",marginTop:15}}> 
            <Text style={{fontSize:20,flex:.87}}>Notify User's</Text>
            <TouchableOpacity onPress={() => setNotifyVisible(!NotifyVisible)}>
                  <Icon name="calendar" size={30} color={"#56ab2f"} />
                </TouchableOpacity>
              </View>
              
              </View>
              <TouchableOpacity onPress={() => updateCard()}>
              <View style={[props.route.params.cards[props.route.params.index].urgent ? styles.BottomContainerUrgent :props.route.params.cards[props.route.params.index].completed ? styles.BottomContainerCompleted : styles.BottomContainerNotCompleted]}> 
                    <View style={{ justifyContent: 'center', alignItems: 'center',}}>
                        <Text style={styles.BottomText}>Update</Text> 
                        </View>
                        
                        </View>
                        </TouchableOpacity>





                        <Modal
                animationType="slide"
                transparent={true}
                visible={NotifyVisible}
                onRequestClose={() => {
                  Alert.alert("Modal has been closed.");
                  setNotifyVisible(!NotifyVisible);
                }}
              >
                <ScrollView contentContainerStyle={style.centeredView}>
                  <View style={style.modalView}>
                    <View style={{flexDirection:"row"}}>
                     
                    <View style={{flex:1}}>
                    {WhoNotify == false ? null : 
                  <TouchableOpacity
                    onPress={() => {setWhoNotify(!WhoNotify)}}
                  >
                    <IconBack name={"arrow-back"} size={20} color={"#56ab2f"}/>
                  </TouchableOpacity>
}
                    </View>
                  <TouchableOpacity
                    onPress={() => {setNotifyVisible(!NotifyVisible); setWhoNotify(false);setNotifyTC(false);setNotifyAgent(false);setNotifyClient(false);setNotifyDescription(null);setNotify(null)}}
                  >
                    <IconClose name={"close"} size={20} color={"red"}/>
                  </TouchableOpacity>
                  </View>
                  
                   
                    {WhoNotify ? null : 
                    <View>
               

<Text style={{fontSize:22,marginBottom: 20,textAlign:"center",color:"#56ab2f",fontWeight:"bold"}}> Who to Notify?</Text>
<View style={styles.buttonGroup}>
<View style={{flexDirection:"row",justifyContent:'space-between',paddingBottom:10}}> 
            <Text style={{fontSize:20}}>Broker</Text>
            <SwitchSelector
style={{width:100,borderWidth:1, borderRadius:5,borderColor:"#56ab2f"}}
  options={options}
  initial={0}
  borderRadius={5}
  textColor={"black"} //'#7a44cf'
  selectedColor={"white"}
  buttonColor={"#56ab2f"}
  borderColor={"#56ab2f"}
  onPress={value =>  {
      if(value == true){
      setNotifyBroker(true)
      
      }
      if(value == false){
        setNotifyBroker(false)
    
      }
  }}
/>
              </View>
            <View style={{flexDirection:"row",justifyContent:'space-between',paddingBottom:10}}> 
            <Text style={{fontSize:20}}>Agent</Text>
            <SwitchSelector
style={{width:100,borderWidth:1, borderRadius:5,borderColor:"#56ab2f"}}
  options={options}
  initial={0}
  borderRadius={5}
  textColor={"black"}
  selectedColor={"white"}
  buttonColor={"#56ab2f"}
  borderColor={"#56ab2f"}
  onPress={value =>  {
      if(value == true){
      setNotifyAgent(true)
      }
      if(value == false){
        setNotifyAgent(false)
      }
  }}
/>
              </View>
              <View style={{flexDirection:"row",justifyContent:'space-between',paddingBottom:10}}> 
            <Text style={{fontSize:20}}>Client</Text>
            <SwitchSelector
style={{width:100,borderWidth:1, borderRadius:5,borderColor:"#56ab2f"}}
  options={options}
  initial={0}
  borderRadius={5}
  textColor={"black"} //'#7a44cf'
  selectedColor={"white"}
  buttonColor={"#56ab2f"}
  borderColor={"#56ab2f"}
  onPress={value =>  {
      if(value == true){
      setNotifyClient(true)
      }
      if(value == false){
        setNotifyClient(false)
      }
  }}
/>
              </View>
              <View style={{flexDirection:"row",justifyContent:'space-between'}}> 
            <Text style={{fontSize:20}}>TC</Text>
            <SwitchSelector
style={{width:100,borderWidth:1, borderRadius:5,borderColor:"#56ab2f"}}
  options={options}
  initial={0}
  borderRadius={5}
  textColor={"black"} //'#7a44cf'
  selectedColor={"white"}
  buttonColor={"#56ab2f"}
  borderColor={"#56ab2f"}
  onPress={value =>  {
      if(value == true){
      setNotifyTC(true)
      
      }
      if(value == false){
        setNotifyTC(false)
    
      }
  }}
/>
              </View>

          
      
      </View> 
                    <Text style={{fontSize:22,marginBottom: 20,textAlign:"center",color:"#56ab2f",fontWeight:"bold"}}>What would you like to say?</Text>
                    <TextInput
                                  style={{borderRadius:5,borderColor:"grey",borderWidth:1,padding:10}}
                                  placeholder='Description'
                                  onChangeText={setNotifyDescription}                    
                              />    

                               <TouchableOpacity
        style={[style.button, style.buttonClose]}
        onPress={() => {CheckBeforeNext()}}
      >
        <Text style={style.textStyle}>Next</Text>
      </TouchableOpacity> 
                    </View>
                    }


            {WhoNotify ? 
            <View> 
              <Text style={{fontSize:24,marginBottom: 20,textAlign:"center",color:"#56ab2f",fontWeight:"bold"}}> Choose A Date</Text>
              <Calendar

                      onDayPress={(day) => { setNotify(new Date(day.timestamp + 86400000).getTime()); }}
                      onPressArrowLeft={subtractMonth => subtractMonth()}
                      onPressArrowRight={addMonth => addMonth()}
                      enableSwipeMonths={true}
                      hideExtraDays={true}
                      markedDates={{notify: {selected: true}}}
                      theme={{
                        selectedDayBackgroundColor: '#56ab2f',
                        todayTextColor: '#00adf5',
                        dayTextColor: '#2d4150',
                        textDisabledColor: '#d9e1e8',
                        arrowColor: '#56ab2f',
                        textDayFontWeight: '300',
                      }}
                    
                    />  
                    {notify != null ? <Text style={{fontSize:18,marginBottom: 20}}>Selected Date: {new Date(notify).toDateString()}</Text> : null}

                  <TouchableOpacity
                    style={[style.button, style.buttonClose]}
                    onPress={() => {setNotifyVisible(!NotifyVisible); Notify(); setWhoNotify(!WhoNotify)}}
                  >
                    <Text style={style.textStyle}>Submit</Text>
                  </TouchableOpacity>
                  </View>
                    : null}
                   
                  </View>
                </ScrollView>
              </Modal>
             
           </View>
           </Container>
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
    button:{
        marginRight:5,
        marginTop:5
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
        borderRadius: 20,
        padding: 10,
    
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
