import React, { useEffect, useState,useRef} from 'react'
import { Text, TouchableOpacity, View,StyleSheet,ScrollView,Platform,Modal,Alert,} from 'react-native'
import styles from '../Authentication/RegistrationScreen/styles';
import { firebase } from '../../firebase/config'
import Container from '../../../Container'
import CurrencyInput from 'react-native-currency-input';
import NumericInput from 'react-native-numeric-input'
import {Calendar} from 'react-native-calendars';
export default function EscrowForm(props) {
    const [address, setNewAddress] = useState('')
    const [datePrepared, setDatePrepared] = useState('')
    const [escrow, setEscrow] = useState(0)
    const [check, setCheck] = useState(false);
    const [price, setPrice] = useState(null); // can also be null
    const [info, setInfo] = useState([]); // can also be null
    const [modalVisible, setModalVisible] = useState(false);
    const [modalVisiblePrep, setModalVisiblePrep] = useState(false);
    const [clients, setTCClients] = useState([]); // can also be null
    const [commission, setCommission] = useState(0);


    const NavigateToSearchAddress = (id) => { 

      if(date == ""){
        alert("Please Enter the date the Escrow begins")
        return
      }
      if(commission == ""){
        alert("Please Enter the commission your Broker would recieve")
        return
      }
      if(escrow == 0){
        alert("Please Enter the Escrow Length")
        return
      }
      if(price == null){
        alert("Please Enter the Price")
        return
      }

      props.navigation.navigate("SearchAddress" ,{name: props.route.params.name,index: props.route.params.index,newEscrow: props.route.params.newEscrow,id: props.id || props.route.params.id, commission: commission/100, price: price,begin:date, days:escrow})
  }


    const [date, setDate] = useState("");
    const [mode, setMode] = useState('date');
    const [show, setShow] = useState(false);

    const ref = useRef();

    useEffect(() => {
      ref.current?.getAddressText((temp)=> console.log("ettty"+temp));
    }, []);



    useEffect(() => {
       firebase.firestore().collection('escrow').doc(props.id || props.route.params.id).get().then(documentSnapshot => {
        setInfo(documentSnapshot.data())
    })
    },[],1)
    
      
       

  

    return (
        <Container> 
         
        <View style={styles.container}>
            <View
                style={{ flex: 1, width: '100%' }}>
                <View style={{justifyContent:'center',alignItems:'center',marginTop:"5%",marginBottom:"5%"}}> 
       <Text style={{ fontSize: 30,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'2%'}}>Escrow Form</Text>
        </View>
    
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styling.centeredView}>
          <View style={styling.modalView}>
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
  
            <TouchableOpacity
              style={[styling.button, styling.buttonClose]}
              onPress={() => setModalVisible(!modalVisible)}
            >
              <Text style={styling.textStyle}>Submit</Text>
            </TouchableOpacity>
            
          </View>
        </View>
      </Modal>

      <View style={{flexDirection:"row",marginBottom:30, justifyContent:"center"}}> 
      <TouchableOpacity
        style={[styling.button, styling.buttonOpen]}
        onPress={() => setModalVisible(true)}
      >
        {date != "" ? 
        <View style={{alignItems:"center"}}> 
        <Text style ={styling.textStyle}>{"Escrow Begin Date: " + new Date(date).toDateString()}</Text></View>
        :  <Text style={styling.textStyle}>When Does your Escrow Begin</Text>}
       
      </TouchableOpacity>
      </View>

<View style={{marginBottom:"2%"}}> 
      <View style={{alignItems:"center"}}> 
                <Text style={{ fontSize: 20,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'2%'}}>Purchase Price</Text> 
        </View>
      <CurrencyInput
        style={styles.input}
      value={price}
      placeholder='Purchase Price'
      onChangeValue={setPrice}
      prefix="$"
      delimiter=","
      separator="."
      precision={2}
      onChangeText={(formattedValue) => {
      }}
    />
    </View>


      <View style={{alignItems:"center",marginBottom:20}}> 
                <Text style={{ fontSize: 20,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'2%'}}>Commission %</Text> 
                <NumericInput 
            value={commission} 
            onChange={value => setCommission(value)} 
            totalWidth={240} 
            totalHeight={50}
            minValue={0}
            iconSize={25}
            step={1} //changed to .01 step // show as a professional 
            valueType='real'
            rounded 
            textColor='#56ab2f' 
            iconStyle={{ color: 'white' }} 
            rightButtonBackgroundColor='#56ab2f' 
            leftButtonBackgroundColor='#56ab2f'/>
            </View>
            <View style={{alignItems:"center",marginBottom:20}}> 
                <Text style={{ fontSize: 20,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'2%'}}>Escrow Days</Text> 
                <NumericInput 
            value={escrow} 
            onChange={value => setEscrow(value)} 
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
            </View>
    
    
               
             
               
<TouchableOpacity
                    style={styles.button}
                    onPress={() => NavigateToSearchAddress()}>
                    <Text style={styles.buttonTitle}>Next</Text>
                </TouchableOpacity>
              
            </View>
        </View>
        
        </Container>
    )
}


const styling = StyleSheet.create({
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
    borderRadius: 5,
    padding: 10,
    
  },
  buttonOpen: {
    backgroundColor: "#56ab2f",
  },
  buttonClose: {
    backgroundColor: "#56ab2f",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center"
  }
});