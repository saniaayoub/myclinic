// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Animated,
//   TouchableHighlight,
//   TouchableOpacity,
//   StatusBar,
// } from 'react-native';

// import {SwipeListView} from 'react-native-swipe-list-view';
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import styles from '../../GlobalStyles';
// // import Octicons from 'react-native-vector-icons/Octicons'
// import { windowWidth,windowHeight } from '../../utils/Dimensions';
// import { AppStyles } from '../../AppStyles';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// const Swiping = ({navigation,data}) => {
//   const [listData, setListData] = useState(data)
// //    [
// //     {
// //       tokenNo: 1,
// //       Name: 'ALi Khan',
// //       Age: '25 ',
// //       Gender: 'Male',
// //     },
// //     {
// //       tokenNo: 3,
// //       Name: 'ALi Khan',
// //       Age: '25 ',
// //       Gender: 'Male',
// //     },
// //     {
// //       tokenNo: 4,
// //       Name: 'ALi Khan',
// //       Age: '25 ',
// //       Gender: 'Male',
// //     },
// //     {
// //       tokenNo: 5,
// //       Name: 'ALi Khan',
// //       Age: '25 ',
// //       Gender: 'Male',
// //     },
// //     {
// //       tokenNo: 2,
// //       Name: 'ALi Khan',
// //       Age: '25 ',
// //       Gender: 'Male',
// //     },
// //   ]

//   const closeRow = (rowMap, rowKey) => {
//     if (rowMap[rowKey]) {
//       rowMap[rowKey].closeRow();
//     }
//   };

//   // const deleteRow = (rowMap, rowKey) => {
//   //   closeRow(rowMap, rowKey);
//   //   const newData = [...listData];
//   //   const prevIndex = listData.findIndex(item => item.key === rowKey);
//   //   newData.splice(prevIndex, 1);
//   //   setListData(newData);
//   // };

//   const onRowDidOpen = rowKey => {
//     console.log('This row opened', rowKey);
//   };

//   const onLeftActionStatusChange = rowKey => {
//     console.log('onLeftActionStatusChange', rowKey);
//   };

//   const onRightActionStatusChange = rowKey => {
//     console.log('onRightActionStatusChange', rowKey);
//   };

//   const onRightAction = rowKey => {
//     console.log('onRightAction', rowKey);
//   };

//   const onLeftAction = rowKey => {
//     console.log('onLeftAction', rowKey);
//   };

//   const VisibleItem = props => {
//     const {
//       data,
//       rowHeightAnimatedValue,
//       removeRow,
//       leftActionState,
//       rightActionState,
//     } = props;

//     if (rightActionState) {
//       Animated.timing(rowHeightAnimatedValue, {
//         toValue: 0,
//         duration: 200,
//         useNativeDriver: false,
//       }).start(() => {
//         removeRow();
//       });
//     }

//     return (
//       <Animated.View
//         style={[styles.rowFront, {height: rowHeightAnimatedValue}]}>
//         <TouchableHighlight
//           style={styles.rowFrontVisible}
//           onPress={() => console.log('Element touched')}
//           underlayColor={'#aaa'}>
//          <View style={[styles.summaryCard]}>
//           <Text
//             style={[
//               styles.H2,
//               {textAlignVertical: 'center', width: windowWidth / 4},
//             ]}>
//             {data.item.tokenNo}
//           </Text>
//           <Text
//             style={[
//               styles.H2,
//               {textAlignVertical: 'center', width: windowWidth / 2.0},
//             ]}>
//             {data.item.Name}
//           </Text>
//           <View>
//             <Text style={[styles.t1, {color: AppStyles.color.placeholder}]}>
//               {data.item.Age}
//             </Text>
//             <Text
//               style={[
//                 styles.t1,
//                 {color: AppStyles.color.placeholder, textAlign: 'right'},
//               ]}>
//               {data.item.Gender}
//             </Text>
//           </View>
//         </View>
//         </TouchableHighlight>
//       </Animated.View>
//     );
//   };

//   const renderItem = (data, rowMap) => {
//     const rowHeightAnimatedValue = new Animated.Value(60);

//     return (
//       <VisibleItem
//         data={data}
//         rowHeightAnimatedValue={rowHeightAnimatedValue}
//         // removeRow={() => deleteRow(rowMap, data.item.name)}
//       />
//     );
//   };

//   const HiddenItemWithActions = props => {
//     const {
//       swipeAnimatedValue,
//       leftActionActivated,
//       rightActionActivated,
//       rowActionAnimatedValue,
//       rowHeightAnimatedValue,
//       onClose,
//       onDelete,
//     } = props;

//     if (rightActionActivated) {
//       Animated.spring(rowActionAnimatedValue, {
//         toValue: 500,
//         useNativeDriver: false
//       }).start();
//     } else {
//       Animated.spring(rowActionAnimatedValue, {
//         toValue: 75,
//         useNativeDriver: false
//       }).start();
//     }

//     return (
//       <Animated.View style={[styles.rowBack, {height: rowHeightAnimatedValue}]}>
//         <Text>Left</Text>
//         {!leftActionActivated && (
//           <TouchableOpacity
//             style={[styles.backRightBtn, styles.backRightBtnLeft]}
//             onPress={onClose}>
//             <MaterialCommunityIcons
//               name="close-circle-outline"
//               size={25}
//               style={styles.trash}
//               color="#fff"
//             />
//           </TouchableOpacity>
//         )}
//         {!leftActionActivated && (
//           <Animated.View
//             style={[
//               styles.backRightBtn,
//               styles.backRightBtnRight,
//               {
//                 flex: 1,
//                 width: rowActionAnimatedValue,
//               },
//             ]}>
//             <TouchableOpacity
//               style={[styles.backRightBtn, styles.backRightBtnRight]}
//               onPress={onDelete}>
//               <Animated.View
//                 style={[
//                   styles.trash,
//                   {
//                     transform: [
//                       {
//                         scale: swipeAnimatedValue.interpolate({
//                           inputRange: [-90, -45],
//                           outputRange: [1, 0],
//                           extrapolate: 'clamp',
//                         }),
//                       },
//                     ],
//                   },
//                 ]}>
//                 <MaterialCommunityIcons
//                   name="trash-can-outline"
//                   size={25}
//                   color="#fff"
//                 />
//               </Animated.View>
//             </TouchableOpacity>
//           </Animated.View>
//         )}
//       </Animated.View>
//     );
//   };

//   const renderHiddenItem = (data, rowMap) => {
//     const rowActionAnimatedValue = new Animated.Value(75);
//     const rowHeightAnimatedValue = new Animated.Value(60);

//     return (
//       <HiddenItemWithActions
//         data={data}
//         rowMap={rowMap}
//         rowActionAnimatedValue={rowActionAnimatedValue}
//         rowHeightAnimatedValue={rowHeightAnimatedValue}
//         onClose={() => closeRow(rowMap, data.item.key)}
//         onDelete={() => deleteRow(rowMap, data.item.key)}
//       />
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar barStyle="dark-content"/>
//       {/* <StatusBar backgroundColor="#FF6347" barStyle="light-content"/> */}
//       <SwipeListView
//         data={listData}
//         renderItem={renderItem}
//         renderHiddenItem={renderHiddenItem}
//         leftOpenValue={75}
//         rightOpenValue={-150}
//         disableRightSwipe
//         onRowDidOpen={onRowDidOpen}
//         leftActivationValue={100}
//         rightActivationValue={-200}
//         leftActionValue={0}
//         rightActionValue={-500}
//         onLeftAction={onLeftAction}
//         onRightAction={onRightAction}
//         onLeftActionStatusChange={onLeftActionStatusChange}
//         onRightActionStatusChange={onRightActionStatusChange}
//       />
//     </View>
//   );
// };
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {SwipeListView} from 'react-native-swipe-list-view';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
// import styles from '../../GlobalStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// const data = [
//   { id: '1', text: 'Item 1' },
//   { id: '2', text: 'Item 2' },
//   // Add more items here
// ];
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';

const Swiping = ({data}) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {role} = useSelector(state => state.auth);

  return (
    <SwipeListView
      data={data}
      renderItem={(data, rowMap) => (
        <TouchableWithoutFeedback onPress={() => {}}>
          <View style={styless.searchCard}>
            <View
              style={{
                flexDirection: 'column',
                marginLeft: 5,
              }}>
              <Text
                style={[
                  styles.t1,
                  {
                    fontFamily: AppStyles.fontTypes.semiBold,
                    paddingLeft: 0,
                  },
                ]}>
                Dr. Haris Ali has Invited to Link Your Account With XYZ Clinic
              </Text>

              <Text
                style={[
                  styles.textSmall,
                  {color: AppStyles.color.placeholder, textAlign: 'left'},
                ]}>
                16 March 23 05:06 PM
              </Text>
            </View>
          </View>
        </TouchableWithoutFeedback>
      )}
      renderHiddenItem={(data, rowMap) => (
        <View style={styless.rowBack}>
          <View
            style={{
              backgroundColor: AppStyles.color.bluePrimary,
              alignItems: 'center',
              justifyContent: 'center',
              paddingHorizontal: 30,
            }}>
            <TouchableOpacity onPress={() => {}}>
              <View
                style={{
                  flexDirection: 'row',
                  // paddingHorizontal: 20,
                }}>
                <MaterialCommunityIcons
                  name="pencil-outline"
                  size={24}
                  color={AppStyles.color.white}
                />
                <Text
                  style={[styles.textSmall, {color: AppStyles.color.white}]}>
                  Edit
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          <View
            style={{
              backgroundColor: AppStyles.color.danger,
              alignItems: 'center',
              justifyContent: 'center',
              paddingHorizontal: 25,
            }}>
            <TouchableOpacity onPress={() => {}}>
              <View style={{flexDirection: 'row'}}>
                <MaterialCommunityIcons
                  name="trash-can-outline"
                  size={24}
                  color={AppStyles.color.white}
                />
                <Text
                  style={[styles.textSmall, {color: AppStyles.color.white}]}>
                  Delete
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      )}
      leftOpenValue={95}
      rightOpenValue={-110}
    />
  );
};

const styless = StyleSheet.create({
  rowFront: {
    alignItems: 'center',
    backgroundColor: '#fff',
    justifyContent: 'center',
    // height: 50,
  },
  rowBack: {
    flex: 1,

    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  searchCard: {
    borderColor: AppStyles.color.greyoutline,
    borderBottomWidth: 1,
    backgroundColor: AppStyles.color.white,
    alignItems: 'center',
    padding: AppStyles.globalPads.all,
  },
});
export default Swiping;
