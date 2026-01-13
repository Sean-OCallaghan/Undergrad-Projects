import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import {SafeAreaView,StyleSheet} from 'react-native';

 const Container = ({children}) => {
     return (
        <LinearGradient 
        colors={['#f0f2f5','#f0f2f5','#f0f2f5']}
        style={styles.gradient}>
        <SafeAreaView style={styles.container}>{children}</SafeAreaView>
      </LinearGradient>
     )
 }

 const styles = StyleSheet.create({
     gradient:{
         flex:1
     },
     container:{
         flex:1,
         marginHorizontal:15,
     }
 })

 export default Container;