import React from 'react';
import {View, TextInput, StyleSheet,Image} from 'react-native';
import {windowHeight, windowWidth} from '../../utils/Dimensions';
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import AntDesign from 'react-native-vector-icons/AntDesign';
// import { Image } from 'react-native-paper/lib/typescript/src/components/Avatar/Avatar';

const Form2 = ({labelValue, placeholderText, iconType,editable, loc,...rest}) => {
  return (
    <View style={styles.inputContainer}>
      <View style={styles.iconStyle}>
      <Image  resizeMode='contain' style={styles.img} source={loc}/>
        {/* <FontAwesome name={iconType} size={25} color="#000" /> */}
      </View>
      <TextInput
        
        editable={editable}
        value={labelValue}
        style={styles.input}
        numberOfLines={1}
        placeholder={placeholderText}
            placeholderTextColor={AppStyles.color.placeholder} 
               {...rest}
      />
    </View>
  );
};

export default Form2;

const styles = StyleSheet.create({
  inputContainer: {
    marginTop: 5,
    marginBottom: 10,
    width: '100%',
    height: windowHeight / 15,
    borderColor: '#ccc',
    borderRadius: 25,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  img:{
width:50,
height:40
  },
  iconStyle: {
    padding: 10,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRightColor: '#ccc',
    borderRightWidth: 1,
    width:100,
  },
  input: {
    padding: 10,
    flex: 1,
    fontSize: 16,
    color: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
});