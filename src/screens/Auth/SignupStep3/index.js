import React from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';
import styles from '../../../GlobalStyles';
import FormPass from '../../../components/formPass';
const SignupStep3 = () => {
  return (
    <View style={styles.container}>
      <View style={styles.imgView}>
        <Image
          style={styles.img}
          source={require('../../../assets/images/MyClinicBlue.png')}></Image>
      </View>
      <Text style={styles.H1}>Set Password </Text>
      {/* <Text style={[styles.t1,{marginTop:10,marginBottom:5}]}>Enter Your Mobile Number for OTP</Text> */}
      {/* <PhoneNumberInput/> */}
      <Text style={styles.H2}>Password </Text>
      <View style={{marginLeft: 25}}>
        <FormPass
          // iconType={require('../../assets/images/pak.png')}
          placeholderText="Enter Password"></FormPass>
      </View>
      <Text style={styles.H2}>Password</Text>
      <View style={{marginLeft: 25}}>
        <FormPass
          // iconType={require('../../assets/images/pak.png')}
          placeholderText="Enter Password"></FormPass>
      </View>
      <View style={{alignItems: 'center', marginTop: 25}}>
        <TouchableOpacity
        
        >
          <Image
            style={styles.img}
            source={require('../../assets/images/Button.png')}
            resizeMode="contain"></Image>
        </TouchableOpacity>
      </View>

      {/* <OtpInput/> */}
    </View>
  );
};

export default SignupStep3;
