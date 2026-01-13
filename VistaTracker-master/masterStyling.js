import { StyleSheet } from 'react-native';

export default StyleSheet.create({

    //adminPage Styling

    InvitationCodeInputTitle:{
        fontSize: 20,
        fontFamily: "Arial-BoldMT",
        color:"#56ab2f",
        fontWeight: "bold"
    },
    input:{
        flex:1,
        fontSize:15
    },
    /// clientCard Styling
    ClientCard:{
        borderRadius:15,
        padding:0
    },
    TopContainer:{
    padding:10
    },
    BottomContainer:{
        backgroundColor:"#56ab2f",
        borderBottomLeftRadius:15,
        borderBottomRightRadius:15,
        height:50
    },
    ClientCardTitle:{
        
        fontSize: 20,
        fontFamily: "Arial-BoldMT",
        color:"#303030",
        fontWeight: "bold"
    

    },
    ClientCardAddress:{
        fontSize: 17,
        fontFamily: "Arial-BoldMT",
        color:"#303030",
        fontWeight: "bold"
    },
    ClientUpdateButton:{
        borderRadius:26,
        width: 150, 
        marginLeft:110,
        backgroundColor: "#56ab2f",
    },
    UpdateClientText:{
        fontSize:20,
        fontFamily: "Arial",
        color:"white",
        fontWeight: "bold",
        marginTop:12
    },



    ///escrowCards.js
    item:{
        borderRadius:15,
       
      },
    arrow:{
    color:"#222",
    shadowColor:"#222",
    },
    arrowCompleted:{
        color:"#006400"
        },
    
    description:{
        color:"#006400",
        fontSize:20
    },
    descriptionCompleted:{
        display:"none"
    },
    urgent:{
        backgroundColor:"red",
   },
   notUrgent:{
    display:"none",
},
   urgentEscrow:{
    display:"none"
},
urgentTitleHide:{
    fontWeight:"bold",
    fontSize:20,
    margin:20,
    display:"none"
},
urgentTitleShow:{
    fontWeight:"bold",
    fontSize:20,
    margin:20,
},
   
    hide:{
        display: "none",
    },
    headerTitle:{
        marginTop:50,
        margin:20,
        color:"#222",
        fontWeight:"bold"
    },
    pageContainer:{
        backgroundColor: 'white',
        
    },
    hide:{
        display:"none"
    },



    /// Escrow Cards
    EscrowCard:{
        borderRadius:15,
        padding:0,    
    },
    EscrowCardContainer:{
        padding:10,
    },
    EscrowTitle:{
        fontSize: 20,
        fontFamily: "Arial-BoldMT",
        color:"#56ab2f",
        fontWeight: "bold",
        padding:12,
    },
    EscrowDate:{
        fontSize: 20,
        fontFamily: "Arial",
        color:'#222'
    },
    EscrowDateHorizontal:{
        fontSize: 16,
        fontFamily: "Arial",
        color:'#222'
    },
    EscrowDescription:{
        fontSize: 16,
        color:'#222'
        
    },
    BottomContainerCompleted:{
        marginTop:10,
        backgroundColor:"#56ab2f",
        borderBottomLeftRadius:15,
        borderBottomRightRadius:15,
        height:50,
    },
    BottomContainerNotCompleted:{
        marginTop:10,
        backgroundColor:"grey",
        borderBottomLeftRadius:15,
        borderBottomRightRadius:15,
        height:50
    },
    BottomContainerNotCompletedHoriz:{
        marginTop:10,
        backgroundColor:"grey",
        borderBottomLeftRadius:15,
        borderBottomRightRadius:15,
        height:50
    },
    BottomContainerUrgent:{
        marginTop:10,
        backgroundColor:"#FF2400",
        borderBottomLeftRadius:15,
        borderBottomRightRadius:15,
        height:50
    },
    BottomText:{
        fontSize:20,
        fontFamily: "Arial",
        color:"white",
        fontWeight: "bold",
        paddingTop:12,
    },
    card:{
        borderRadius:20,
    },
    //EscrowCalender.js
    MainHeader:{
        fontSize: 30,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'2%'
    },
    SubHeader:{
        fontSize: 25,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'5%'
    },
    NotificationHeader:{
        fontSize: 15,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'1%'
    },
    hairline: {
        backgroundColor: '#222',
        height: 1,
        width: '100%',

      },
    

    footerView: {
        flex: 1,
        alignItems: "center",
        marginTop: 20
    },
    footerText: {
        fontSize: 16,
        color: 'white'
    },
    footerLink: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16
    },



    //COUNTDOWN.js
    time:{
        fontSize: 25,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'2%',
        marginRight: '2%'
    },
    timeDescription:{
        fontSize: 25,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'2%',
        marginRight: '2%'
    },
    timeDescriptionProgress:{
        fontSize: 20,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'5%'
    },
    TimeHeader:{
        fontSize: 28,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'2%'
    },
    ///////////ESCROW INFORMATION
    SubHeaderEscrow:{
        fontSize: 20,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'5%'
    },
    FileUploader:{
        fontSize: 20,
        fontFamily: "Arial-BoldMT",
        color:"#56ab2f",
        fontWeight: "bold",
        
    },
    TitleEscrowInformation:{
        fontSize: 18,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'5%',
        flex: 1,
    },

    NotifyMe:{
        fontSize: 15,
        flex: 1,
    },
    subtext:{
        fontSize: 12,
        lineHeight: 15,
    },
    SubHeaderEscrowInformation:{
        fontSize: 25,
        fontFamily: "Arial",
        fontWeight: "bold",
        color:"#56ab2f",
        marginBottom:'2%'
    },
})