import React from 'react';
import {
  Alert,
  FlatList,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
// import styles from '../../GlobalStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch} from 'react-redux';
import {setFlag} from '../../../redux/actions';
import {SwipeListView} from 'react-native-swipe-list-view';
import {moderateScale} from 'react-native-size-matters';
import Ellipse from '../../../assets/images/Ellipse.svg';
import Ellipse2 from '../../../assets/images/Ellipse2.svg';
import {windowWidth} from '../../../utils/Dimensions';
import AddFees from '../Queue/AddFees';
// const data = [
//   { id: '1', text: 'Item 1' },
//   { id: '2', text: 'Item 2' },
//   // Add more items here
// ];

const History = ({data, navigation, role}) => {
  console.log(navigation, 'navigation dekho');
  const dispatch = useDispatch();
  return (
    <FlatList
      data={data}
      keyExtractor={(e, i) => i.toString()}
      renderItem={(elem, rowMap) => (
        <TouchableWithoutFeedback
          // disabled={!elem?.item?.isEditable ? true : false}
          onPress={() => {
            console.log(elem?.item);
            if (!elem?.item?.isEditable) {
              dispatch(setFlag('non-editable'));
              navigation.navigate('currentPatient', {
                data: elem?.item,
                flag: true,
                editable: elem?.item?.isEditable,
              });
            } else {
              dispatch(setFlag('editable'));
              navigation.navigate('currentPatient', {
                data: elem?.item,
                flag: true,
                editable: elem?.item?.isEditable,
              });
            }
          }}>
          <View style={[styless.searchCard]}>
            <View style={{flexDirection: 'row'}}>
              <View
                style={{
                  width: '60%',
                  paddingLeft: AppStyles.globalPads.all,
                  paddingTop: AppStyles.globalPads.top,
                  alignSelf: 'flex-end',
                }}>
                <Text
                  style={[
                    styles.textSmall,

                    {
                      color: AppStyles.color.placeholder,
                      fontSize: AppStyles.fontSize.normalSmall,
                    },
                  ]}>
                  Token # {elem?.item?.tokenNumber}
                </Text>
                <Text
                  style={[
                    styles.t1,
                    {
                      fontFamily: AppStyles.fontTypes.semiBold,
                      marginVertical:
                        Platform.OS === 'ios' ? moderateScale(5) : 0,
                      paddingLeft: 0,
                      fontSize: AppStyles.fontSize.normal,
                    },
                  ]}>
                  {elem?.item?.patientName}
                </Text>
              </View>
              <View
                style={{
                  width: '40%',
                  paddingTop: AppStyles.globalPads.top,
                  paddingRight: AppStyles.globalPads.all,
                  alignSelf: 'flex-end',
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignSelf: 'flex-end',
                    alignItems: 'center',
                  }}>
                  <MaterialCommunityIcons
                    name="cash-multiple"
                    size={moderateScale(20)}
                    color={AppStyles.color.bluePrimary}
                  />
                  <Text
                    style={[
                      styles.textSmall,
                      {
                        color: AppStyles.color.bluePrimary,
                        paddingLeft: wp(1),
                        fontFamily: AppStyles.fontTypes.bold,
                        fontSize: AppStyles.fontSize.normal,
                        justifyContent: 'center',
                      },
                    ]}>
                    {' '}
                    Rs. {elem?.item?.netAmount?.toLocaleString()}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.textSmall,
                    {
                      color: AppStyles.color.placeholder,
                      textAlign: 'right',
                      marginVertical:
                        Platform.OS === 'ios' ? moderateScale(5) : 0,
                    },
                  ]}>
                  {elem?.item?.age} ,
                  {elem?.item?.gender.substring(0, 1).toUpperCase()}
                  {elem?.item.gender.substring(1, elem?.item?.gender?.length)}
                </Text>
              </View>
            </View>
            <AddFees billItemsList={elem?.item?.patientOPDDetail} />
          </View>
        </TouchableWithoutFeedback>
      )}

      // disableRightSwipe
      // rightOpenValue={-165}
    />
    // rightActionValue={()=>Alert.alert("hogaya")}
  );
};

const styless = StyleSheet.create({
  rowFront: {
    // alignItems: 'center',
    backgroundColor: '#fff',
    justifyContent: 'center',
    height: 50,
  },
  rowBack: {
    // alignItems: 'center',
    // backgroundColor:AppStyles.color.bluePrimary,
    flex: 1,
    minHeight: hp(8),
    flexDirection: 'row',
    justifyContent: 'space-between',
    // paddingLeft: 15,
  },
  searchCard: {
    // width: wp(90),
    // borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    borderRightWidth: 0,
    borderLeftWidth: 0,
    backgroundColor: AppStyles.color.white,
    minHeight: hp(8),
    // alignItems: 'center',
    // justifyContent:'center'
    // alignSelf: 'center',
  },
});
export default History;

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#f4f4f4',
//     flex: 1,
//   },

// });
