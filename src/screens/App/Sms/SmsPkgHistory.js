import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import React, {useRef, useState, useEffect} from 'react';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {AppStyles} from '../../../AppStyles';
import PaymentMethod from '../../Hannan/Component/PaymentMethod';
import RBSheet from 'react-native-raw-bottom-sheet';
import {useSelector} from 'react-redux';
import moment from 'moment';
import Feather from 'react-native-vector-icons/Feather';

const PackageHistory = () => {
  const [selectedOption, setSelectedOption] = useState('Purchased History'); // Set initial state to 'Purchased History'

  const [selectedItems, setSelectedItems] = useState([]);

  const [bitem, bsetitem] = useState(null); // Add this line

  const handleOptionSelect = option => {
    setSelectedOption(option);
    if (option === 'All History') {
      refRBSheet.current.close();
      setSelectedItems(
        subscriptionSMSHistory?.filter(
          item => !(item?.isCancelled === false && item?.isPaid === false),
        ),
      );
    } else if (option === 'Purchased History') {
      refRBSheet.current.close();
      setSelectedItems(
        subscriptionSMSHistory?.filter(
          item => !item?.isCancelled && item?.isPaid,
        ),
      );
    }
  };

  const refRBSheet1 = useRef();
  const refRBSheet = useRef();

  const subscriptionSMSHistory = useSelector(
    state => state.auth.getsmsSubscription,
  );

  useEffect(() => {
    setSelectedOption('Purchased History'); // Set selected option to 'Purchased History' when component mounts
    setSelectedItems(
      subscriptionSMSHistory?.filter(
        item => !item?.isCancelled && item?.isPaid,
      ),
    );
  }, [subscriptionSMSHistory]);

  // console.log(
  //   ' SMSSSSSSSSSSSS      HISTORYYYY======================>>>>>>>>>>>>>>>',
  //   subscriptionSMSHistory,
  // );

  const formatDate = inputDate => {
    return moment(inputDate).format('DD MMM YYYY');
  };

  const touchhh = itemDedo => {
    console.log(itemDedo, 'llll');
    bsetitem(itemDedo);
    if (itemDedo) {
      // console.log(refRBSheet1?.current);
      refRBSheet1?.current?.open();
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 10,
          marginTop: 15,
        }}>
        <Text style={styles.historyText}>{selectedOption}</Text>
        <Feather
          name={'chevron-down'}
          color={'#6B6F80'}
          size={20}
          style={{marginTop: 4}}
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

        {selectedItems?.map(item => (
          <View key={item?.subscriptionID} style={{marginHorizontal: 10}}>
            <View style={styles.mainView}>
              <View style={styles.firstView}>
                <View style={{width: '40%'}}>
                  <Text style={styles.key}>Package Name</Text>

                  {/* <Text style={styles.keyone}>Purchased on</Text> */}

                  {item?.isCancelled === false && item?.isPaid ? (
                    <Text style={styles.keyone}>Purchased on</Text>
                  ) : (
                    <Text style={styles.keyoneCancel}>Cancelled on</Text>
                  )}
                </View>
                <View style={{width: '60%'}}>
                  <Text style={styles.value}>{item?.subscriptionNote}</Text>
                  <Text style={styles.value}>
                    {formatDate(item?.subscriptionStartDate)}
                  </Text>
                </View>
              </View>

              {/* <TouchableOpacity onPress={() => {



                                bsetitem(item);
                                refRBSheet1.current.open()



                            }}> */}

              <TouchableOpacity onPress={() => touchhh(item)}>
                <Text style={styles.moreStyle}>View More</Text>
              </TouchableOpacity>
              <RBSheet
                ref={refRBSheet1}
                closeOnDragDown={true}
                closeOnPressMask={true}
                customStyles={{
                  wrapper: {},
                  container: {
                    height: '50%',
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
                  packageTitle={'SMS Package History'}
                  packageName={bitem ? bitem?.subscriptionNote : null}
                  subscription={'true'}
                  // purchasedOnTitle={"Purchased On"}

                  purchasedOnTitle={
                    bitem?.isCancelled ? 'Cancelled on' : 'Purchased On'
                  }
                  keyoneStyle={{
                    color: bitem?.isCancelled ? '#E62E2E' : '#069952',
                  }}
                  purchasedOn={
                    bitem ? formatDate(bitem?.modifiedTimestamp) : null
                  }
                  subscriptionStartDateTitle={'Subscription Start Date'}
                  subscriptionStartDate={
                    bitem ? formatDate(bitem?.subscriptionStartDate) : null
                  }
                  subscriptionEndDateTitle={'Subscription End Date'}
                  subscriptionEndDate={
                    bitem ? formatDate(bitem?.subscriptionEndDate) : null
                  }
                  payment={bitem ? bitem?.paymentMethod : null}
                  onPressBack={() => refRBSheet1.current.close()}
                />
              </RBSheet>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default PackageHistory;

const styles = StyleSheet.create({
  flatlist: {
    // marginHorizontal: scale(10),
    // borderWidth: 1,
    // borderColor: AppStyles.color.greyoutline,
    marginVertical: verticalScale(10),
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

  historyText: {
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
    color: AppStyles.color.textColor,
    paddingRight: scale(5),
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

  historyButton: {
    borderWidth: 1,
    marginVertical: verticalScale(5),
    paddingVertical: verticalScale(10),
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: scale(10),
    paddingHorizontal: scale(10),
    borderRadius: moderateScale(5),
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
});
