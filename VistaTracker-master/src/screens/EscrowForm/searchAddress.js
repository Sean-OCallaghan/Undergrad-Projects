import React, { useEffect, useState,useRef} from 'react'
import { Text, TextInput, TouchableOpacity, View,StyleSheet,ScrollView,Platform,Modal,Alert,} from 'react-native'
import styles from '../Authentication/RegistrationScreen/styles';
import Container from '../../../Container'

import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

export default function SearchAddress(props) {
    const [address, setNewAddress] = useState('')

    const NavigateToChooseTC = (id) => {
        if(address == ''){
            alert("Please choose this Escrow's Address")
            return
        }
        props.navigation.navigate("ChooseTC" , {name:props.route.params.name,index: props.route.params.index,newEscrow: props.route.params.newEscrow,id: props.route.params.id,address: address, commission: props.route.params.commission, price: props.route.params.price,begin:props.route.params.begin, days:props.route.params.days})
    }

    console.log(props.route.params.commission)
    const ref = useRef();

    useEffect(() => {
        ref.current?.getAddressText((temp)=> console.log("ettty"+temp));
      }, []);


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
        marginBottom:'2%'}}>Search for Address</Text>
        </View>
    


                  <GooglePlacesAutocomplete
          ref={ref}
          placeholder='Search for Address'
          onPress={(data, details = null) => {
            setNewAddress(data.structured_formatting.main_text)
          }}
          query={{
            key: 'AIzaSyCmWeUHWUyRaznPZpyqT_Ed5T-PriX2xss',
            language: 'en',
          }}
          styles={{
           container:{
             flex:0,
           },
          }}
        />
        
          
          
<TouchableOpacity
                    style={styles.button}
                    onPress={() => NavigateToChooseTC()}>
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