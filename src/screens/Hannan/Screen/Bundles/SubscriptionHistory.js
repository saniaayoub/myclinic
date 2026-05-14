// import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React, { useRef, useState, useEffect } from 'react'
// import { moderateScale, scale, verticalScale } from 'react-native-size-matters'
// import { AppStyles } from '../../../../AppStyles'
// import PaymentMethod from '../../Component/PaymentMethod'
// import RBSheet from "react-native-raw-bottom-sheet";
// import { useSelector } from 'react-redux'
// import moment from 'moment'
// import Feather from 'react-native-vector-icons/Feather'

// const SubscriptionHistory = () => {

//     const [selectedOption, setSelectedOption] = useState('Purchased History'); // Set initial state to 'Purchased History'

//     const [selectedItems, setSelectedItems] = useState([]);

//     const [bitem, bsetitem] = useState(null); // Add this line

//     const subscriptionHistory = useSelector(state => state.auth.getSubscription);

//     console.log("HISTORYYYYYYYYYY========>>", subscriptionHistory)

//     const handleOptionSelect = (option) => {
//         setSelectedOption(option);
//         if (option === 'All History') {
//             refRBSheet.current.close()
//             setSelectedItems(subscriptionHistory?.filter(item => !(item?.isCancelled === false && item?.isPaid === false)));
//         } else if (option === 'Purchased History') {
//             refRBSheet.current.close()
//             setSelectedItems(subscriptionHistory?.filter(item => !item?.isCancelled && item?.isPaid));
//         }
//     };

//     const refRBSheet = useRef();
//     const refRBSheetOne = useRef();

//     const formatDate = (inputDate) => {
//         return moment(inputDate).format('DD MMM YYYY');
//     };

//     useEffect(() => {
//         setSelectedOption('Purchased History'); // Set selected option to 'Purchased History' when component mounts
//         setSelectedItems(subscriptionHistory?.filter(item => !item?.isCancelled && item?.isPaid));
//     }, [subscriptionHistory]);

//     const touchhh = (itemDedo) => {
//         console.log("MERA ITEM",itemDedo)
//         bsetitem(itemDedo)
//         if (itemDedo) {
//             console.log("HAHAAAAAAAAAAAAAAAA",refRBSheetOne?.current)
//             refRBSheetOne?.current?.open()
//         }
//     }

//     return (
//         <View style={{ flex: 1, backgroundColor: 'white' }}>
//             <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: scale(10), marginTop: verticalScale(15) }}>
//                 <Text style={styles.historyText}>{selectedOption}</Text>
//                 <Feather name={'chevron-down'} color={'#6B6F80'} size={20} style={{ marginTop: verticalScale(4) }} onPress={() => refRBSheet.current.open()} />
//             </View>

//             <ScrollView>

//                 <RBSheet
//                     ref={refRBSheet}
//                     closeOnDragDown={true}
//                     closeOnPressMask={true}
//                     customStyles={{
//                         wrapper: {},
//                         container: {
//                             height: '30%',
//                             width: '100%',
//                             borderTopLeftRadius: 15,
//                             borderTopRightRadius: 15
//                         },
//                         draggableIcon: {
//                             backgroundColor: "#9EA2B3",
//                             width: '12%',
//                             height: '6%',
//                         }
//                     }}
//                 >

//                     <Text style={styles.text}>History</Text>

//                     <TouchableOpacity onPress={() => handleOptionSelect('All History')} style={styles.historyButton}>
//                         <Text style={styles.allhistoryText}>All </Text>
//                     </TouchableOpacity>
//                     <TouchableOpacity onPress={() => handleOptionSelect('Purchased History')} style={styles.historyButton}>
//                         <Text style={styles.allhistoryText}>Purchased</Text>
//                     </TouchableOpacity>
//                 </RBSheet>

//                 {selectedItems?.map((item) => (
//                     <View key={item?.subscriptionID} style={{ marginHorizontal: 10 }}>
//                         <View style={styles.mainView}>
//                             <View style={styles.firstView}>
//                                 <View style={{ width: '40%' }}>
//                                     <Text style={styles.key}>Package Name</Text>

//                                     {/* <Text style={styles.keyone}>Purchased on</Text> */}

//                                     {item?.subscriptionType === 'Trial' ?

//                                         <Text style={styles.keyone}>Trial Start Date</Text>
//                                         :

//                                         (item?.isCancelled === false && item?.isPaid ?
//                                             <Text style={styles.keyone}>Purchased on</Text>

//                                             :
//                                             <Text style={styles.keyoneCancel}>Cancelled on</Text>
//                                         )}

//                                 </View>
//                                 <View style={{ width: '60%' }}>
//                                     <Text style={styles.value}>{item?.subscriptionNote}</Text>

//                                     {item?.subscriptionType === 'Trial' ?

//                                         <Text style={styles.value}>{formatDate(item?.subscriptionStartDate)}</Text>
//                                         :

//                                         <Text style={styles.value}>{formatDate(item?.modifiedTimestamp)}</Text>

//                                     }

//                                 </View>
//                             </View>

//                             <TouchableOpacity onPress={() => touchhh(item)}>

//                                 <Text style={styles.moreStyle}>View More</Text>
//                             </TouchableOpacity>
//                             <RBSheet
//                                 ref={refRBSheetOne}
//                                 closeOnDragDown={true}
//                                 closeOnPressMask={true}
//                                 customStyles={{
//                                     wrapper: {},
//                                     container: {
//                                         height: '52%',
//                                         width: '100%',
//                                         borderTopLeftRadius: 15,
//                                         borderTopRightRadius: 15
//                                     },
//                                     draggableIcon: {
//                                         backgroundColor: "#9EA2B3",
//                                         width: '12%',
//                                         height: '6%',
//                                     }
//                                 }}
//                             >

//                                 <PaymentMethod
//                                     BundleHistory={'show'}
//                                     packageTitle={'Subscription History'}
//                                     packageName={bitem ? bitem?.subscriptionNote : null}
//                                     subscription={'true'}

//                                     // purchasedOnTitle={"Purchased On"}

//                                     keyoneStyle={{ color: bitem?.isCancelled ? "#E62E2E" : "#069952" }}

//                                     purchasedOnTitle={bitem?.subscriptionType !== 'Trial' && (bitem?.isCancelled ? "Cancelled on" : "Purchased On")}
//                                     purchasedOn={bitem?.subscriptionType !== 'Trial' && (bitem ? formatDate(bitem?.modifiedTimestamp) : null)}

//                                     subscriptionStartDateTitle={bitem?.subscriptionType === 'Trial' ? "Trial Start Date" : "Subscription Start Date"}
//                                     subscriptionStartDate={bitem ? formatDate(bitem?.subscriptionStartDate) : null}

//                                     subscriptionEndDateTitle={bitem?.subscriptionType === 'Trial' ? "Trial End Date" : "Subscription End Date"}
//                                     subscriptionEndDate={bitem ? formatDate(bitem?.subscriptionEndDate) : null}

//                                     paymentMethodTitle={bitem?.subscriptionType === 'Trial' ? null : "Payment Method"}
//                                     payment={bitem?.subscriptionType === 'Trial' ? null : bitem?.paymentMethod}

//                                     onPressBack={() => refRBSheetOne.current.close()}

//                                 />

//                             </RBSheet>
//                         </View>
//                     </View>
//                 ))}
//             </ScrollView>
//         </View>
//     );
// };

// export default SubscriptionHistory;

import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useRef, useState, useEffect, createRef} from 'react';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {AppStyles} from '../../../../AppStyles';
import PaymentMethod from '../../Component/PaymentMethod';
import RBSheet from 'react-native-raw-bottom-sheet';
import {useSelector} from 'react-redux';
import moment from 'moment';
import Feather from 'react-native-vector-icons/Feather';

const SubscriptionHistory = () => {
  const [selectedOption, setSelectedOption] = useState('Purchased History');
  const [selectedItems, setSelectedItems] = useState([]);
  const subscriptionHistory = useSelector(state => state.auth.getSubscription);

  console.log('HISTORYYYYYYYYYY========>>', subscriptionHistory);
  console.log(selectedItems, 'selectedItems');
  const handleOptionSelect = option => {
    setSelectedOption(option);
    if (option === 'All History') {
      refRBSheet.current.close();
      setSelectedItems(
        subscriptionHistory?.filter(
          item => !(item?.isCancelled === false && item?.isPaid === false),
        ),
      );
    } else if (option === 'Purchased History') {
      refRBSheet.current.close();
      setSelectedItems(
        subscriptionHistory?.filter(item => !item?.isCancelled && item?.isPaid),
      );
    }
  };

  const refRBSheet = useRef();
  const refRBSheetArray = useRef([]);

  const formatDate = inputDate => {
    return moment(inputDate).format('DD MMM YYYY');
  };

  useEffect(() => {
    setSelectedOption('Purchased History');
    setSelectedItems(
      subscriptionHistory?.filter(item => !item?.isCancelled && item?.isPaid),
    );
    // Ensure the array has references for each item in selectedItems
    refRBSheetArray.current = Array(selectedItems.length)
      .fill()
      .map((_, i) => refRBSheetArray.current[i] || createRef());
  }, [subscriptionHistory]);

  const openBottomSheet = index => {
    refRBSheetArray.current[index]?.open();
  };

  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: scale(10),
          marginTop: verticalScale(15),
        }}>
        <Text style={styles.historyText}>{selectedOption}</Text>
        <Feather
          name={'chevron-down'}
          color={'#6B6F80'}
          size={20}
          style={{marginTop: verticalScale(4)}}
          onPress={() => refRBSheet.current.open()}
        />
      </View>
      <ScrollView>
        <RBSheet
          ref={refRBSheet}
          closeOnDragDown={true}
          closeOnPressMask={true}
          customStyles={{
            wrapper: {},
            container: {
              height: '30%',
              width: '100%',
              borderTopLeftRadius: 15,
              borderTopRightRadius: 15,
            },
            draggableIcon: {
              backgroundColor: '#9EA2B3',
              width: '12%',
              height: '6%',
            },
          }}>
          <Text style={styles.text}>History</Text>
          <TouchableOpacity
            onPress={() => handleOptionSelect('All History')}
            style={styles.historyButton}>
            <Text style={styles.allhistoryText}>All </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleOptionSelect('Purchased History')}
            style={styles.historyButton}>
            <Text style={styles.allhistoryText}>Purchased</Text>
          </TouchableOpacity>
        </RBSheet>
        {selectedItems?.map((item, index) => {
          console.log('ITEMMMMMMMMMMM', item);
          const [part1, part2] = item?.subscriptionNote
            ?.split('+')
            .map(part => part.trim());
          console.log('ITEMMMMMMMMMMM', part1, part2);
          return (
            <View key={item?.subscriptionID} style={{marginHorizontal: 10}}>
              <View style={styles.mainView}>
                <View style={styles.firstView}>
                  <View style={{width: '60%'}}>
                    <Text style={styles.key}>Package Name</Text>
                    {part2 && <Text style={styles.key}>Sms Package</Text>}
                    {item?.assignedNoOfSMS && (
                      <Text style={styles.key}>Assigned SMS</Text>
                    )}

                    {item?.subscriptionType === 'Trial' ? (
                      <Text style={styles.keyone}>Trial Start Date</Text>
                    ) : item?.isCancelled === false && item?.isPaid ? (
                      <>
                        <Text style={styles.key}>Subscription End Date</Text>
                        <Text style={styles.keyone}>Purchased on</Text>
                      </>
                    ) : (
                      <Text style={styles.keyoneCancel}>Cancelled on</Text>
                    )}
                  </View>
                  <View style={{width: '40%'}}>
                    <Text style={styles.value}>{part1}</Text>
                    {part2 && <Text style={styles.value}>{part2}</Text>}
                    {item?.assignedNoOfSMS && (
                      <Text style={styles.value}>
                        {item?.assignedNoOfSMS} SMS
                      </Text>
                    )}
                    {item?.subscriptionType === 'Trial' ? (
                      <Text style={styles.value}>
                        {formatDate(item?.subscriptionStartDate)}
                      </Text>
                    ) : (
                      <>
                        <Text style={styles.value}>
                          {formatDate(item?.subscriptionEndDate)}
                        </Text>
                        <Text style={styles.value}>
                          {formatDate(item?.modifiedTimestamp)}
                        </Text>
                      </>
                    )}
                  </View>
                </View>
                <TouchableOpacity onPress={() => openBottomSheet(index)}>
                  <Text style={styles.moreStyle}>View More</Text>
                </TouchableOpacity>
                <RBSheet
                  ref={ref => (refRBSheetArray.current[index] = ref)}
                  closeOnDragDown={true}
                  closeOnPressMask={true}
                  customStyles={{
                    wrapper: {},
                    container: {
                      height: '52%',
                      width: '100%',
                      borderTopLeftRadius: 15,
                      borderTopRightRadius: 15,
                    },
                    draggableIcon: {
                      backgroundColor: '#9EA2B3',
                      width: '12%',
                      height: '6%',
                    },
                  }}>
                  <PaymentMethod
                    BundleHistory={'show'}
                    packageTitle={'Subscription History'}
                    packageName={item ? item?.subscriptionNote : null}
                    subscription={'true'}
                    keyoneStyle={{
                      color: item?.isCancelled ? '#E62E2E' : '#069952',
                    }}
                    purchasedOnTitle={
                      item?.subscriptionType !== 'Trial' &&
                      (item?.isCancelled ? 'Cancelled on' : 'Purchased On')
                    }
                    purchasedOn={
                      item?.subscriptionType !== 'Trial' &&
                      (item ? formatDate(item?.modifiedTimestamp) : null)
                    }
                    subscriptionStartDateTitle={
                      item?.subscriptionType === 'Trial'
                        ? 'Trial Start Date'
                        : 'Subscription Start Date'
                    }
                    subscriptionStartDate={
                      item ? formatDate(item?.subscriptionStartDate) : null
                    }
                    subscriptionEndDateTitle={
                      item?.subscriptionType === 'Trial'
                        ? 'Trial End Date'
                        : 'Subscription End Date'
                    }
                    subscriptionEndDate={
                      item ? formatDate(item?.subscriptionEndDate) : null
                    }
                    paymentMethodTitle={
                      item?.subscriptionType === 'Trial'
                        ? null
                        : 'Payment Method'
                    }
                    payment={
                      item?.subscriptionType === 'Trial'
                        ? null
                        : item?.paymentMethod
                    }
                    onPressBack={() => refRBSheetArray.current[index]?.close()}
                  />
                </RBSheet>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default SubscriptionHistory;

const styles = StyleSheet.create({
  flatlist: {
    // marginHorizontal: scale(10),
    // borderWidth: 1,
    // borderColor: AppStyles.color.greyoutline,
    // marginVertical: verticalScale(5),
    marginHorizontal: scale(10),
    borderRadius: moderateScale(10),
  },

  mainView: {
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(10),
    marginVertical: verticalScale(10),
    borderRadius: moderateScale(10),
  },

  firstView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  key: {
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    color: AppStyles.color.textColor,
  },
  value: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    color: '#6B6F80',
    textAlign: 'right',
  },
  moreStyle: {
    textAlign: 'center',
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    textDecorationLine: 'underline',
  },
  keyone: {
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    color: '#069952',
  },
  keyoneCancel: {
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    color: '#E62E2E',
  },
  historyText: {
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
    color: AppStyles.color.textColor,
    paddingRight: scale(5),
  },
  historyButton: {
    borderWidth: 1,
    marginVertical: verticalScale(5),
    paddingVertical: verticalScale(10),
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: scale(10),
    paddingHorizontal: scale(10),
    borderRadius: moderateScale(5),
  },

  allhistoryText: {
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.textColor,
  },

  text: {
    textAlign: 'center',
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
    color: AppStyles.color.textColor,
  },
});
