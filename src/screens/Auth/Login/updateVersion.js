import { Image, StyleSheet, Text, TouchableOpacity, View ,Platform,Linking,BackHandler, Alert} from 'react-native'
import React from 'react'
import { AppStyles } from '../../../AppStyles'
import { scale, verticalScale } from 'react-native-size-matters'
import CustomButton from '../../../components/Button'

const UpdateVersion = () => {

    const linkTest =()=>{
        //org.reactjs.native.example.MYCLINICAPP app bundleID
        const packageName='com.myclinicapp'
        const playStoreUrl = `https://play.google.com/store/apps/details?id=${packageName}`;
    const appId='org.reactjs.native.example.MYCLINICAPP'
        const appStoreUrl = `https://apps.apple.com/app/id${appId}`;
        if (Platform.OS === 'ios') {
          Linking.openURL(appStoreUrl)
        }
        else{
    
          Linking.openURL(playStoreUrl);
        }
    
      }
  return (
    <View style={{flex:1,backgroundColor:AppStyles.color.white,justifyContent:'center'}}>
    <Image source={require('../../../assets/images/rocket.png')} style={{alignSelf:'center',resizeMode:'contain',height:verticalScale(230),width:scale(230)}}/>
    <Text style={{textAlign:'center',color:AppStyles.color.textColor,fontFamily:AppStyles.fontTypes.bold,fontSize:AppStyles.fontSize.HSmall,marginTop:verticalScale(30)}}>New Update Is Available</Text>
    <Text style={{textAlign:'center',marginHorizontal:scale(20),color:'#3E414C',fontSize:AppStyles.fontSize.normal,fontFamily:AppStyles.fontTypes.semiBold,marginTop:verticalScale(10)}}>Because of substantial new feature we’ve recently added, Our app requires an update before you can continue to use it</Text>
    <View style={{marginTop:verticalScale(70)}}>
    <CustomButton title={'Update Now'} 
    onPress={()=>{
        linkTest()
    }} 
    align={'center'}/>
    <TouchableOpacity onPress={()=>{
      if(Platform.OS==='ios'){
        // Linking.openURL('app-switcher:')
        Alert.alert("Close the app and update the application")
      }
      else{

        BackHandler.exitApp()
      }
    }}>
      <Text style={{textAlign:'center',textDecorationLine:'underline',color:AppStyles.color.bluePrimary,fontFamily:AppStyles.fontTypes.semiBold,marginTop:verticalScale(30),fontSize:AppStyles.fontSize.normal}}>Close App</Text>
    </TouchableOpacity>
    </View>
    </View>
  )
}

export default UpdateVersion