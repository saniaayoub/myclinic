import { View,Text, Linking } from "react-native";
import FormInput from "../../components/form";
import { useState } from "react";
import CustomButton from "../../components/Button";
import { moderateScale } from "react-native-size-matters";

const WhatTest =()=>{

const [phone,setPhone]=useState()
const [whatsAppMsg, setWhatsAppMsg] = useState(
    'Please follow https://aboutreact.com',
  );

  const initiateWhatsApp = () => {
    // Check for perfect 10 digit length
    // if (phone?.length != 10) {
    //   alert('Please insert correct WhatsApp number');
    //   return;
    // }
    // Using 91 for India
    // You can change 91 with your country code
    let url =
      'whatsapp://send?text=' + 
       whatsAppMsg +
      '&phone=92' + phone;
    Linking.openURL(url)
      .then((data) => {
        console.log('WhatsApp Opened');
      })
      .catch(() => {
        alert('Make sure Whatsapp installed on your device');
      });
  };

    return(
        <View>

        <FormInput
        label={'Enter Number'}
        placeholderText={'Enter Number'}
        labelValue={phone}
        onChangeText={(val)=>setPhone(val)}
        />
<View style={{marginTop:moderateScale(25),alignItems:'center'}}>

        <CustomButton
        title={'Send Whatsapp'}
        onPress={initiateWhatsApp}
        
        />
        </View>
        </View>
    )
}

export default WhatTest