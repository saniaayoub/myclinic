import React,{useState} from 'react';
import {View, TextInput, StyleSheet, Image} from 'react-native';
import {windowHeight, windowWidth} from '../../utils/Dimensions';
import DropDownPicker from 'react-native-dropdown-picker';

import AntDesign from 'react-native-vector-icons/AntDesign';
import { AppStyles } from '../../AppStyles';
//{open,setOpen,value,setValue,items,setItems, ...rest}
const FormPicker = ({align}) => {
 const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    {label: 'Apple', value: 'apple'},
    {label: 'Banana', value: 'banana'}
  ]);
 
    return (
    <View style={[styles.inputContainer,{alignSelf:align}]}>
   
      <DropDownPicker
      
      textStyle={styles.tStyle}
      dropDownDirection='TOP'
      autoScroll
      arrowIconContainerStyle={styles.conStyle}
    //   disableBorderRadius={true}
      containerStyle={styles.conStyle}
      arrowIconStyle={{borderColor:AppStyles.color.inputbg}}
      dropDownContainerStyle={styles.pConStyle}
      style={styles.input}
      open={open}
      value={value}
      items={items}
      setOpen={setOpen}
      setValue={setValue}
      setItems={setItems}
    />
      
    </View>
  );
};

export default FormPicker;

const styles = StyleSheet.create({
  inputContainer: {
    marginTop: 5,
    marginBottom: 10,
    width: windowWidth/1.15,
    height: windowHeight / 15,
    // borderColor: '#ccc',
    borderRadius: 5,
    // borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppStyles.color.inputbg,
  },
  conStyle:{
borderWidth:0,

borderColor:AppStyles.color.inputbg
    // color:
  },
  iconStyle: {
    padding: 10,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    // borderRightColor: '#ccc',
    // borderRightWidth: 1,
    width: 50,
  },img:{
width:50,
height:40,
marginLeft:5
  },
pConStyle:{
backgroundColor:AppStyles.color.inputbg,
borderColor:AppStyles.color.inputbg
},
  tStyle:{
    color:AppStyles.color.placeholder,
    fontFamily:"NotoSans-Regular",
    fontSize:AppStyles.fontSize.normal
  },
arrowI:{
    color:AppStyles.color.inputbg
},
  input: {
    padding: 10,
    flex: 1,
    fontSize: 16,
    color: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily:"NotoSans-Regular",
    backgroundColor:AppStyles.color.inputbg
  },
});