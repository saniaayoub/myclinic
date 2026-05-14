import React, {useState} from 'react';
import {
  View,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Image,
  Text,
} from 'react-native';
import {windowHeight, windowWidth} from '../../utils/Dimensions';
import DropDownPicker from 'react-native-dropdown-picker';
import styles from '../../GlobalStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {AppStyles} from '../../AppStyles';
import {Layout} from '@ui-kitten/components';
import {moderateScale} from 'react-native-size-matters';
//{open,setOpen,value,setValue,items,setItems, ...rest}
const FormHalfPicker2 = ({
  labelValue,
  keyboardType,
  pad,
  placeholderText,
  onChangeText,
  iconType,
  max,
  width,
  error,
  align,
  label,
  required,
  onSelectItem,
  ...rest
}) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    {
      label: 'Today',
      value: 'Today',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
    {
      label: 'Weekly',
      value: 'Weekly',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
    {
      label: 'Monthly',
      value: 'Monthly',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
    {
      label: 'Yearly',
      value: 'Yearly',
      labelStyle: {
        fontSize: AppStyles.fontSize.normalSmall,
      },
    },
  ]);

  return (
    <Layout
      style={{
        width: '50%',
      }}>
      {/* <TouchableOpacity
        onPress={() => {
          setOpen(!open);
        }}
        style={{
          justifyContent: 'space-around',
          alignItems: 'center',
          // width: '30%',
          paddingHorizontal: 15,
          paddingVertical: 5,
          backgroundColor: AppStyles.color.inputbg,
          flexDirection: 'row',
          borderRadius: 50,
        }}>
        <Text style={styles.H2Blue}>{label}</Text>

        <MaterialCommunityIcons
          size={25}
          name="menu-down"
          color={AppStyles.color.bluePrimary}
        />
      </TouchableOpacity> */}

      <DropDownPicker
        style={styles.dateDropdown}
        dropDownContainerStyle={styles.dropdowncontainer}
        ArrowDownIconComponent={({style}) => (
          <AntDesign
            // style={{marginRight: 5}}
            color={AppStyles.color.bluePrimary}
            name={'caretdown'}
            size={moderateScale(16)}
          />
        )}
        ArrowUpIconComponent={({style}) => (
          <AntDesign
            // style={{marginRight: 5}}
            color={AppStyles.color.bluePrimary}
            name={'caretup'}
            size={moderateScale(16)}
          />
        )}
        placeholder={label}
        placeholderStyle={styles.H2Blue}
        labelStyle={styles.H2Blue}
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setItems}
        onSelectItem={onSelectItem}
        closeOnBackPressed={true}
      />
    </Layout>
  );
};

export default FormHalfPicker2;

// const styles = StyleSheet.create({
//   inputContainer: {
//     marginTop: 5,
//     marginBottom: 10,
//     width: windowWidth/2.4,
//     height: windowHeight / 15,
//     // borderColor: '#ccc',
//     borderRadius: 5,
//     // borderWidth: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: AppStyles.color.inputbg,
//   },
//   conStyle:{
// borderWidth:0,

// borderColor:AppStyles.color.inputbg
//     // color:
//   },
//   iconStyle: {
//     padding: 10,
//     height: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     // borderRightColor: '#ccc',
//     // borderRightWidth: 1,
//     width: 50,
//   },img:{
// width:50,
// height:40,
// marginLeft:5
//   },
// pConStyle:{
// backgroundColor:AppStyles.color.inputbg,
// borderColor:AppStyles.color.inputbg
// },
//   tStyle:{
//     color:AppStyles.color.placeholder,
//     fontFamily:"NotoSans-Regular",
//     fontSize:AppStyles.fontSize.normal
//   },
// arrowI:{
//     color:AppStyles.color.inputbg
// },
//   input: {
//     padding: 10,
//     flex: 1,
//     fontSize: 16,
//     color: '#333',
//     justifyContent: 'center',
//     alignItems: 'center',
//     fontFamily:"NotoSans-Regular",
//     backgroundColor:AppStyles.color.inputbg
//   },
// });
