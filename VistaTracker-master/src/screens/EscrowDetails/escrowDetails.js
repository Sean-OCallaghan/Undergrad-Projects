import React, { useEffect, useState} from 'react'
import {Modal, Text, TextInput, TouchableOpacity, View,  StyleSheet} from 'react-native'
import { firebase } from '../../firebase/config'
import { Card } from 'react-native-elements'
import { ScrollView } from 'react-native-gesture-handler'
import Icon from 'react-native-vector-icons/Feather'
import styles from '../../../masterStyling';
import Container from '../../../Container'
import { Alert } from 'react-native'
import { Calendar} from 'react-native-calendars';
import CurrencyInput from 'react-native-currency-input';
import { formatNumber } from 'react-native-currency-input';
import NumericInput from 'react-native-numeric-input'
import { setBadgeCountAsync } from 'expo-notifications'
import {archiveUser,activateUser} from './archiveUser'




export default function EscrowInformation(props, { route, navigation }) {
  if(props.extraData.type == "agent" || props.extraData.type == "broker"){
  if(props.route.params.archive == true){
  React.useLayoutEffect(() => {
    props.navigation.setOptions({
      headerRight: () => (
          <TouchableOpacity onPress={()=> activate()}><Text style={{color:'white',fontSize:16, padding:10}}>Activate User</Text></TouchableOpacity>


      ),
    });
  }, [props.navigation]);
}else{
  React.useLayoutEffect(() => {
    props.navigation.setOptions({
      headerRight: () => (
          <TouchableOpacity onPress={()=> archive()}><Text style={{color:'white',fontSize:16, padding:10}}>Archive User</Text></TouchableOpacity>


      ),
    });
  }, [props.navigation]);
}
  }

  const archive = () => {
    Alert.alert(
      'Are you Sure you want to archive this user?',
      '',
      [
        {text: 'No', onPress: () => console.log('NO Pressed'), style: 'cancel'},
        {text: 'Yes', onPress: () => {archiveUser(props.extraData.id,props.route.params.id, props.extraData.community),props.navigation.navigate("Clients")}},
      ]
    );
  }
  const activate = () => {
    Alert.alert(
      'Are you Sure you want to Activate this user?',
      '',
      [
        {text: 'No', onPress: () => console.log('NO Pressed'), style: 'cancel'},
        {text: 'Yes', onPress: () => {activateUser(props.extraData.id,props.route.params.id, props.extraData.community),props.navigation.navigate("Clients")}},
      ]
    );
  }

  const [escrow, setEscrow] = useState(false)
  const [escrowDays, setEscrowDays] = useState(0)
  const [time, setTime] = useState("")
  const [cards, setCards] = useState([])
  const [info, setInfo] = useState([])
  const [price, setPrice] = useState("0");  
  const [priceUpdate, setPriceUpdate] = useState("0");
  const [tc, setTC] = useState("None");

  const [escrowDaysUpdate, setEscrowDaysUpdate] = useState(0)
  const [commission, setCommission] = useState(0)
  const [commissionUpdate, setCommissionUpdate] = useState(0)


  const [user, setUser] = useState("")
  const [start, setStart] = useState(false)

  const [notificationToken, setNotificationToken] = useState(props.extraData.notificationToken)
  const [modalVisibleDays, setModalVisibleDays] = useState(false);
  const [modalVisiblePrep, setModalVisiblePrep] = useState(false);
  const [modalVisibleStart, setModalVisibleStart] = useState(false);
  const [modalVisiblePrice, setModalVisiblePrice] = useState(false);
  const [modal, setModal] = useState(false);

  const updatePrep = (prep) => {
    info[props.route.params.index].datePrepared = prep
    firebase.firestore().collection("escrow").doc(props.route.params.id).update({escrow: info}).catch((error) => console.log(error))
    setModalVisiblePrep(!modalVisiblePrep)
  }
  const updateStart = (start) => {
    info[props.route.params.index].startTime = start
    firebase.firestore().collection("escrow").doc(props.route.params.id).update({escrow: info }).catch((error) => console.log(error))
  }
  const updateDays = () => {
    if (escrowDaysUpdate == "") {
      Alert.alert("Please Enter the Escrow Length")
      return
    }
    info[props.route.params.index].escrowDays = parseInt(escrowDaysUpdate)
    firebase.firestore().collection("escrow").doc(props.route.params.id).update({escrow: info}).catch((error) => console.log(error))
    setModalVisibleDays(!modalVisibleDays)
  }
  const updateCommission = () => {
    if (commissionUpdate == 0) {
      Alert.alert("Please Update your Commission")
      return
    }
    info[props.route.params.index].commission= commissionUpdate/100
    firebase.firestore().collection("escrow").doc(props.route.params.id).update({escrow: info}).catch((error) => console.log(error))
    setModal(!modal)
    setCommissionUpdate(0)
  }

  const formattedValue = formatNumber(price, {
    separator: ',',
    prefix: '$',
    delimiter: ',',
    signPosition: 'beforePrefix',
  });
  const updatePrice = () => {

    if (priceUpdate == 0.00) {
      Alert.alert("Please Enter a Price")
      return
    }
    info[props.route.params.index].price = priceUpdate
    firebase.firestore().collection("escrow").doc(props.route.params.id).update({escrow: info}).catch((error) => console.log(error))
    setModalVisiblePrice(!modalVisiblePrice)
    setPriceUpdate(0.00)
  }
  useEffect(() => {
    const subscriber = firebase.firestore().collection("users").doc(props.route.params.id).onSnapshot(documentSnapshot => {
      setUser(documentSnapshot.data())
    })
    return () => subscriber();

  },[],1)
  useEffect(() => {
    const subscriber1 = firebase.firestore().collection("escrow").doc(props.route.params.id).onSnapshot(documentSnapshot => {
      setEscrow(documentSnapshot.data().escrow[props.route.params.index].escrowStart)
      setTime(documentSnapshot.data().escrow[props.route.params.index].startTime);
      setEscrowDays(documentSnapshot.data().escrow[props.route.params.index].escrowDays);
      setNotificationToken(documentSnapshot.data().escrow[props.route.params.index].notificationToken)
      setCards(documentSnapshot.data().escrow[props.route.params.index].cards)
      setInfo(documentSnapshot.data().escrow)
      setPrice(documentSnapshot.data().escrow[props.route.params.index].price)
      setStart(documentSnapshot.data().escrow[props.route.params.index].escrowStart)
      setCommission(documentSnapshot.data().escrow[props.route.params.index].commission)
      if(documentSnapshot.data().escrow[props.route.params.index].transactionCoordinator != ""){
        if(documentSnapshot.data().escrow[props.route.params.index].transactionCoordinator != "None")
        firebase.firestore().collection("users").doc(documentSnapshot.data().escrow[props.route.params.index].transactionCoordinator).get().then((doc) => {
          setTC(doc.data().name)
        })

      }
        })
    return () => subscriber1();
  },[],1)
  return (

    <Container>
      <ScrollView>


      {props.extraData.type == "agent" || props.extraData.type == "broker" || props.extraData.type == "TC" ?
          <View> 
          <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <Text style={styles.NotificationHeader}>Email</Text><Text>{user.email}</Text>
              </View>
              </Card>


              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <Text style={styles.NotificationHeader}>Phone</Text><Text>{user.phone}</Text>
              </View>
              </Card>
              
              <TouchableOpacity onPress={() => setModalVisiblePrice(!modalVisiblePrice)}>
              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <View style={{flexDirection:"row"}}>   
              <Text style={styles.NotificationHeader}>Selling Price</Text>
              <Icon style={{marginLeft:10}} name="edit" size={20} color={"#56ab2f"} />
              </View>
              <Text>{formattedValue}</Text>
              
              </View> 
              </Card>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModal(!modal)}>
              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
            <View style={{flexDirection:"row"}}>   
              <Text style={styles.NotificationHeader}>Broker Commission</Text>
              <Icon style={{marginLeft:10}} name="edit" size={20} color={"#56ab2f"} />
              </View>
              
              <Text>{commission*100}%</Text>
              </View>
              </Card>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setModalVisibleDays(!modalVisibleDays)}>
              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
            <View style={{flexDirection:"row"}}>   
              <Text style={styles.NotificationHeader}>Escrow Length</Text>
              <Icon style={{marginLeft:10}} name="edit" size={20} color={"#56ab2f"} />
              </View>
              
              <Text>{escrowDays} Days</Text>
              </View>
              </Card>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setModalVisibleStart(!modalVisibleStart)}>
              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              
            <View style={{flexDirection:"row"}}>   
              <Text style={styles.NotificationHeader}>Escrow Begin</Text>
              <Icon style={{marginLeft:10}} name="edit" size={20} color={"#56ab2f"} />
              </View>
              
              <Text>{new Date(time).toDateString()}</Text>
              </View>
              </Card>
              </TouchableOpacity>

              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <Text style={styles.NotificationHeader}>Escrow Ends</Text><Text>{new Date((parseInt(escrowDays) * 86400000) + time).toDateString()}</Text>
              </View>
              </Card>

              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <Text style={styles.NotificationHeader}>Transaction Coordinator</Text><Text>{tc}</Text>
              </View>
              </Card>
</View>
:  
<View> 

<Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <Text style={styles.NotificationHeader}>Email</Text><Text>{user.email}</Text>
              </View>
              </Card>


              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <Text style={styles.NotificationHeader}>Phone</Text><Text>{user.phone}</Text>
              </View>
              </Card>
              
              {start ? 
              <View>
              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <Text style={styles.NotificationHeader}>Selling Price</Text>
              <Text>{formattedValue}</Text>
              </View>
              </Card>

              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <Text style={styles.NotificationHeader}>Broker Commission</Text>
              
              
              <Text>{commission*100}%</Text>
              </View>
              </Card>

              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <Text style={styles.NotificationHeader}>Escrow Length</Text>
              <Text>{escrowDays} Days</Text>
              </View>
              </Card>

              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <Text style={styles.NotificationHeader}>Escrow Begin</Text>
              <Text>{new Date(time).toDateString()}</Text>
              </View>
              </Card>

              <Card containerStyle={styling.pending}>
            <View style={{ flexDirection: "row",justifyContent:"space-between"}}>
              <Text style={styles.NotificationHeader}>Escrow Ends</Text><Text>{new Date((parseInt(escrowDays) * 86400000) + time).toDateString()}</Text>
              </View>
              </Card>
               </View>
              : null}



</View>
}
            <View style={styling.centeredView}>
           
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisiblePrice}
                onRequestClose={() => {
                  Alert.alert("Modal has been closed.");
                  setModalVisiblePrice(!modalVisiblePrice);
                }}
              >
                <View style={styling.centeredView}>
                  <View style={styling.modalView}>
<Text style={styles.NotificationHeader}>Update Selling Price</Text>

                  <CurrencyInput
        style={styling.input}
      value={priceUpdate}
      placeholder='Selling Price'
      onChangeValue={setPriceUpdate}
      prefix="$"
      delimiter=","
      separator="."
      precision={2}
      onChangeText={(formattedValue) => {
      }}
    />


                    <View style={{ flexDirection: "row" }}>
                      <TouchableOpacity
                        style={[styling.button, styling.buttonClose]}
                        onPress={() => {setModalVisiblePrice(!modalVisiblePrice),setPriceUpdate(0.00)}}
                      >
                        <Text style={styling.textStyle}>Close</Text>
                      </TouchableOpacity>
                      <View style={{ margin: 5 }}></View>
                      <TouchableOpacity
                        style={[styling.button, styling.buttonClose]}
                        onPress={() => { setModalVisiblePrice(!modalVisiblePrice),updatePrice(); }}
                      >
                        <Text style={styling.textStyle}>Submit</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </Modal>

              <Modal
                animationType="slide"
                transparent={true}
                visible={modal}
                onRequestClose={() => {
                  Alert.alert("Modal has been closed.");
                  setModal(!modal)
                }}
              >
                <View style={styling.centeredView}>
                  <View style={styling.modalView}>
                  <Text style={styles.NotificationHeader}>Update Commission Percentage</Text>


                  <NumericInput 
            value={commissionUpdate} 
            onChange={value => setCommissionUpdate(value)} 
            totalWidth={240} 
            totalHeight={50}
            minValue={0}
            iconSize={25}
            step={1}
            valueType='real'
            rounded 
            textColor='#56ab2f' 
            iconStyle={{ color: 'white' }} 
            rightButtonBackgroundColor='#56ab2f' 
            leftButtonBackgroundColor='#56ab2f'/>


                    <View style={{ flexDirection: "row" }}>
                      <TouchableOpacity
                        style={[styling.button, styling.buttonClose]}
                        onPress={() => {setModal(!modal),setCommissionUpdate(0.00)}}
                      >
                        <Text style={styling.textStyle}>Close</Text>
                      </TouchableOpacity>
                      <View style={{ margin: 5 }}></View>
                      <TouchableOpacity
                        style={[styling.button, styling.buttonClose]}
                        onPress={() => { setModal(!modal),updateCommission(); }}
                      >
                        <Text style={styling.textStyle}>Submit</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </Modal>
              <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisibleDays}
                onRequestClose={() => {
                  Alert.alert("Modal has been closed.");
                  setModalVisibleDays(!modalVisibleDays);
                }}
              >
                <View style={styling.centeredView}>
                  <View style={styling.modalView}>
                  <Text style={styles.NotificationHeader}>Update Escrow Length</Text>


                  <NumericInput 
            value={escrowDaysUpdate} 
            onChange={value => setEscrowDaysUpdate(value)} 
            totalWidth={240} 
            totalHeight={50}
            minValue={0}
            iconSize={25}
            step={5}
            valueType='real'
            rounded 
            textColor='#56ab2f' 
            iconStyle={{ color: 'white' }} 
            rightButtonBackgroundColor='#56ab2f' 
            leftButtonBackgroundColor='#56ab2f'/>


                    <View style={{ flexDirection: "row" }}>
                      <TouchableOpacity
                        style={[styling.button, styling.buttonClose]}
                        onPress={() => setModalVisibleDays(!modalVisibleDays)}
                      >
                        <Text style={styling.textStyle}>Close</Text>
                      </TouchableOpacity>
                      <View style={{ margin: 5 }}></View>
                      <TouchableOpacity
                        style={[styling.button, styling.buttonClose]}
                        onPress={() => { updateDays(); }}
                      >
                        <Text style={styling.textStyle}>Submit</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </Modal>







              <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisiblePrep}
                onRequestClose={() => {
                  Alert.alert("Modal has been closed.");
                  setModalVisiblePrep(!modalVisiblePrep);
                }}
              >
                <View style={styling.centeredView}>
                  <View style={styling.modalView}>

                    <Calendar

                      onDayPress={(day) => { updatePrep(day.timestamp + 86400000); setModalVisiblePrep(!modalVisiblePrep); }}
                      onDayLongPress={(day) => { console.log('selected day', day) }}
                      onMonthChange={(month) => { console.log('month changed', month) }}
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

                    <TouchableOpacity
                      style={[styling.button, styling.buttonClose]}
                      onPress={() => setModalVisiblePrep(!modalVisiblePrep)}
                    >
                      <Text style={styling.textStyle}>Close</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>




              <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisibleStart}
                onRequestClose={() => {
                  Alert.alert("Modal has been closed.");
                  setModalVisibleStart(!modalVisibleStart);
                }}
              >
                <View style={styling.centeredView}>
                  <View style={styling.modalView}>
                    <Calendar

                      onDayPress={(day) => { updateStart(day.timestamp + 86400000); setModalVisibleStart(!modalVisibleStart); }}
                      onDayLongPress={(day) => { console.log('selected day', day) }}
                      onMonthChange={(month) => { console.log('month changed', month) }}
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

                    <TouchableOpacity
                      style={[styling.button, styling.buttonClose]}
                      onPress={() => setModalVisibleStart(!modalVisibleStart)}
                    >
                      <Text style={styling.textStyle}>Close</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>
            </View>
      </ScrollView>
    </Container>
  )
}

const styling = StyleSheet.create({
  hairline: {
    backgroundColor: '#222',
    height: 1,
    width: '100%',
    marginBottom:10,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22
  },
  pending:{
    borderColor:"grey",
    borderRadius:10,
    borderWidth:3
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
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
});