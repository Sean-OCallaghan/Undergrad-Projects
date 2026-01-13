import React, { useState,useEffect} from 'react'
import {Text, View, Button, TextInput, StatusBar,Alert} from 'react-native'
import Container from '../../../Container'
import { StripeProvider,useStripe} from "@stripe/stripe-react-native";


export default function Payment() {

    const [name, setName] = useState("");
    const [amount, setAmount] = useState("1");
    const stripe = useStripe();

    const donate = async () => {
      try {
        const finalAmount = parseInt(amount);
        if (finalAmount < 1) return Alert.alert("You cannot donate below 1 INR");
        const response = await fetch("http://localhost:3000/donate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ amount: finalAmount, name }),
        });
        const data = await response.json();
        if (!response.ok) {
          return Alert.alert(data.message);
        }
        const initSheet = await stripe.initPaymentSheet({
          paymentIntentClientSecret: data.clientSecret,
        });
        if (initSheet.error) {
          console.error(initSheet.error);
          return Alert.alert(initSheet.error.message);
        }
        const presentSheet = await stripe.presentPaymentSheet({
          clientSecret: data.clientSecret,
        });
        if (presentSheet.error) {
          console.error(presentSheet.error);
          return Alert.alert(presentSheet.error.message);
        }
        Alert.alert("Donated successfully! Thank you for the donation.");
      } catch (err) {
        console.error(err);
        Alert.alert("Payment failed!");
      }
    };

    return (
        <Container > 
            
              <View style={{justifyContent:'center',alignItems:'center',marginTop:"5%",marginBottom:"8%"}}> 
              <Text>This is the payment Page</Text>
      </View>


      <View>
  <StatusBar style="dark" />
  <StripeProvider publishableKey="pk_test_51JwzOrHkZoLviwGUQuYnMGh1gebJQgIQxkBEmL3uZdKYNKbFRz38W4Be9ZnvzZIa2FNBN4yMoQSy3KaY7rUh7gbn00zGILb3Bl">
    <View>
  <TextInput
    placeholder="Name"
    style={{ padding: 10, borderColor: "black", borderWidth: 1 }}
    value={name}
    onChangeText={(e) => setName(e)}
  />
  <TextInput
    placeholder="Amount"
    keyboardType="numeric"
    style={{ padding: 10, borderColor: "black", borderWidth: 1 }}
    value={amount}
    onChangeText={(e) => setAmount(e)}
  />
  <Button title="Donate" onPress={donate} />
</View>
  </StripeProvider>
</View>
        </Container>
    )
}