import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Text, Alert } from 'react-native';
import PhoneInput from 'react-native-phone-number-input';
import { windowHeight, windowWidth } from '../../utils/Dimensions';
import { AppStyles } from '../../AppStyles';
import { moderateScale } from 'react-native-size-matters';

const { width } = Dimensions.get('window');

const PhoneNumberInput = () => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handlePhoneNumberChange = (value) => {
    console.log(phoneNumber.length)
   if (value.length <=12){
    setPhoneNumber(value);
    console.log(value)
    // console.log(phoneNumber.length)
  }
    else{
        console.log("Bus kardoo")
    }
  };

  const inputWidth = width - 40; // Adjust the margin

  return (
    <View style={styles.container}>
      <PhoneInput
        defaultCode="PK"
        layout="first"
        containerStyle={[styles.inputContainer]}
        textInputStyle={[styles.input,{height:moderateScale(50)}]}
        flagButtonStyle={styles.flag}
        codeTextStyle={styles.code}
        
        placeholder="xxxxxxxx"
        value={phoneNumber}
        onChangeFormattedText={handlePhoneNumberChange}
        // withShadow
      />
      <Text>{phoneNumber}</Text>
    <Text>{phoneNumber.length}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // justifyContent: 'center',
    alignItems: 'center',
    // height:windowHeight/12,
    // // marginHorizontal: 20,
    // backgroundColor:AppStyles.color.inputbg
  },
  inputContainer: {
    // borderWidth: 1,
    borderRadius: 15,
    // borderColor: 'lightblue',
    // paddingHorizontal: 10,
    width:windowWidth/1.1,
    height:windowHeight/12,
    // paddingVertical: 5,
    marginTop: 10,
    backgroundColor:AppStyles.color.inputbg2
  },
  input: {
    fontSize: 18,
  backgroundColor:AppStyles.color.inputbg2,
    height:windowHeight/12, 
    width:windowWidth/1.3
},
flag:{
  backgroundColor:AppStyles.color.inputbg2,
  height:windowHeight/12
},
code:{
  backgroundColor:AppStyles.color.inputbg2,
  // height:windowHeight/12,
  // width:windowWidth/5,
  // marginTop:
}
});

export default PhoneNumberInput;
