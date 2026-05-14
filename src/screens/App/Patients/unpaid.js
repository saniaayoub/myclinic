import {Layout, Text} from '@ui-kitten/components';
import React, {useEffect, useRef, useState} from 'react';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import SearchBar from '../../../components/searchBar';
import useGetPatients from '../../../hooks/useGetPatients';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {windowHeight} from '../../../utils/Dimensions';
import ClinicInfo from '../../Auth/ClinicInfo';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import {useApi} from '../../../api';
import RBSheeet from '../../../components/BottomSheet';
import FormInput from '../../../components/form';
import CustomButton from '../../../components/Button';
import {ScrollView} from 'react-native-gesture-handler';
import {formatMobileNumber} from '../../../utils/numFormatter';
import Sort from '../../../assets/images/page_info.svg';
import RBSheet from 'react-native-raw-bottom-sheet';
import { setLoader } from '../../../redux/actions';
var reg = new RegExp(/^\d+$/);

const PendingPayments = ({navigation}) => {
  const patients = useGetPatients();
  const [clicked, setClicked] = useState(false);
  const [unpaidPatients, setUnpaidPatients] = useState([]);
  const [pendingAmount, setPendingAmount] = useState(0);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [collectedAmount, setCollectedAmount] = useState('');
  const [formattedAmount, setFormattedAmount] = useState('');
  const [filteredList, setFilteredList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const contactRef = useRef();
  const {loader, patientsList, totalPatients} = useSelector(
    state => state.auth,
  );
  const [sortId, setSortId] = useState(null); // Default sort order: High to Low
  const api = useApi();
  const dispatch=useDispatch()
  const getData = () => {
    dispatch(setLoader(true))
    api?.getPendingPayments({doctorClinicId: 10}).then(res => {
      setUnpaidPatients(res?.data?.body?.patients);
      dispatch(setLoader(false))
      console.log(res?.data?.body?.patients, 'pending payments');
      setFilteredList(res?.data?.body?.patients);
    });
  };
  useEffect(() => {
    getData();
    TypeCheck();
  }, [patients.searchValue]);
  const handleSearch = (query, allPatients, filterId = 1) => {
    setSearchQuery(query);

    // Determine sort order based on filter ID
    const sortOrder = filterId === 2 ? 1 : -1; // 1 = Low to High, -1 = High to Low

    // Filter by search query (name or cell number)
    let filtered = allPatients;

    if (query?.trim()) {
      const lowerQuery = query.toLowerCase();
      filtered = allPatients.filter(
        item =>
          item.name?.toLowerCase().includes(lowerQuery) ||
          item.cellNumber?.includes(query)||
          item.emrNo?.toLowerCase().includes(lowerQuery)
        
      );
    }

    // Sort filtered results by balanceAmount
    filtered.sort((a, b) => {
      const aBalance = Number(a.patientBalanceAmount) || 0;
      const bBalance = Number(b.patientBalanceAmount) || 0;
      return sortOrder * (aBalance - bBalance);
    });
    console.log(filtered, 'filtered list');
    setFilteredList(filtered);
  };

  useFocusEffect(
    React.useCallback(() => {
      if (patients?.pageNumber > 1) {
        patients?.fetch();
      }
      return () => {
        // Do something when the screen is unfocused
        // Useful for cleanup functions
      };
    }, [patients?.pageNumber]),
  );

  const TypeCheck = () => {
    let str = patients.searchValue;
    if (!str) {
      patients.setType('');
      return;
    }
    if (reg.test(str)) {
      patients?.setType(true);
    } else {
      patients?.setType(false);
    }
  };

  const onCancel = () => {
    if (patients?.pageNumber !== 1) {
      patients?.setPageNumber(1);
    } else {
      patients?.fetch(true);
    }
  };
  const filter = [
    {id: 1, label: 'High to Low'},
    {id: 2, label: 'Low To High'},
  ];
  const handleLoadMore = () => {
    if (patients.pageNumber < patients?.totalPages) {
      patients.setPageNumber(patients?.pageNumber + 1);
    }
  };

  const onRefresh = () => {
    patients.setPageNumber(1);
    patients.setTotalPages(1);
    patients.fetch(true, 1);
    patients?.setType('');
  };
  const openDialer = phoneNumber => {
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url).catch(err => {
      console.error('Failed to open dialer:', err);
    });
  };
  const openSMS = (phoneNumber, message = '') => {
    console.log(message);
    let msg = `${
      message?.name
    }, you have an outstanding previous due of Rs. ${message?.patientBalanceAmount?.toLocaleString()}. Please clear your dues at your earliest convenience.For queries please call 123-456-7890. Thank you.`;
    const url = `sms:${phoneNumber}${
      message ? `?body=${encodeURIComponent(msg)}` : ''
    }`;
    Linking.openURL(url).catch(err => {
      console.error('Failed to open SMS:', err);
    });
  };
  const ContactUser = () => {
    return (
      <>
        <View style={[]}>
          <View style={{alignSelf: 'center', alignItems: 'center'}}>
            <View style={styles.notiIcon}>
              <MaterialCommunityIcons
                name={'wallet-outline'}
                size={25}
                color={AppStyles.color.bluePrimary}
              />
            </View>
            <Text
              style={[
                styles.H1,
                {
                  fontSize: AppStyles.fontSize.normal,
                  paddingLeft: moderateScale(4),
                },
              ]}>
              Contact{' '}
            </Text>
            <Text style={[styles?.textSmall, {alignSelf: 'flex-start'}]}>
              Would you like to call or message{' '}
              <Text style={[{fontFamily: AppStyles.fontTypes.semiBold}]}></Text>
            </Text>
          </View>
          <View
            style={[
              {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginHorizontal: moderateScale(15),
                marginTop: moderateScale(20),
              },
            ]}>
            <TouchableOpacity
              onPress={() => {
                openDialer(selectedPatient?.cellNumber);
                contactRef?.current?.close();
              }}
              style={[
                {
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: moderateScale(15),
                  borderWidth: 1,
                  borderColor: AppStyles.color.greyoutline,
                  paddingHorizontal: moderateScale(10),
                  paddingVertical: moderateScale(5),
                  width: '47%',
                },
              ]}>
              <MaterialCommunityIcons
                name="phone-outline"
                size={moderateScale(20)}
                color={AppStyles.color.bluePrimary}
              />
              <Text
                style={[
                  styles.normal,
                  {
                    marginLeft: moderateScale(5),
                    fontSize: moderateScale(14),
                    color: AppStyles.color.bluePrimary,
                    fontFamily: AppStyles.fontTypes.semiBold,
                  },
                ]}>
                Call
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => [
                openSMS(selectedPatient?.cellNumber, selectedPatient),
                contactRef?.current?.close(),
              ]}
              style={[
                {
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: moderateScale(15),
                  borderWidth: 1,
                  borderColor: AppStyles.color.greyoutline,
                  paddingHorizontal: moderateScale(10),
                  paddingVertical: moderateScale(5),
                  width: '47%',
                  backgroundColor: AppStyles.color.bluePrimary,
                },
              ]}>
              <MaterialCommunityIcons
                name="email-outline"
                size={moderateScale(20)}
                color={AppStyles.color.white}
              />
              <Text
                style={[
                  styles.normal,
                  {
                    marginLeft: moderateScale(5),
                    fontSize: moderateScale(14),
                    color: AppStyles.color.white,
                    fontFamily: AppStyles.fontTypes.semiBold,
                  },
                ]}>
                SMS
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </>
    );
  };
  const ColectPayment = ({a}) => {
    const item = a;
    const submit = async () => {
      await api
        ?.addPayments({
          patientId: item?.id,
          collectedAmount: value.replace(/,/g, ''),
        })
        .then(res => {
          console.log(res, 'payment added');
          setCollectedAmount('');
          setSelectedPatient(null);
          setFormattedAmount('');
          setValue('');
          getData();
          rb1?.current?.close();
          // patients.fetch(true);
        });
    };
    console.log(a, 'peeendd');
    const pendingAmount = a?.patientBalanceAmount || 0; // Ensure it's defined
    const [value, setValue] = useState(pendingAmount.toLocaleString());

    const formatWithCommas = numStr => {
      return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    };

    const handleTextChange = text => {
      const digitsOnly = text.replace(/\D/g, '');

      if (Number(digitsOnly) <= pendingAmount) {
        setValue(formatWithCommas(digitsOnly));
      }
    };

    return (
      <View style={[]}>
        <View style={{alignSelf: 'center', alignItems: 'center'}}>
          <View style={styles.notiIcon}>
            <MaterialCommunityIcons
              name={'wallet-outline'}
              size={25}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text
            style={[
              styles.H1,
              {
                fontSize: AppStyles.fontSize.normal,
                paddingLeft: moderateScale(4),
              },
            ]}>
            Collect Payment
          </Text>
          <Text style={[styles?.textSmall, {alignSelf: 'flex-start'}]}>
            The pending amount to be collected is{' '}
            <Text style={[{fontFamily: AppStyles.fontTypes.semiBold}]}>
              Rs. {pendingAmount.toLocaleString()}
            </Text>
          </Text>
        </View>

        <FormInput
          placeholderText=""
          onChangeText={handleTextChange}
          labelValue={value}
          required={true}
          label={'Payment Collected'}
          keyboardType="numeric"
        />
 {item?.patientBalanceAmount ? (
              <Text style={styles.liveFee}>
                Remaining Balance Amount:{' '}
                <Text style={{fontFamily: AppStyles.fontTypes.semiBold}}>
                  Rs.{' '}
                </Text>
                {(
                  item?.patientBalanceAmount -
                  Number(value?.replace(/[^0-9]/g, ''))
                )?.toLocaleString()}
              </Text>
            ) : null}
        <CustomButton
          onPress={submit}
          marginT={moderateScale(20)}
          title={'Confirm'}
          align={'center'}
        />
      </View>
    );
  };

  const NewCard = ({item, onPressPaid, onPressContact}) => {
    console.log(item, 'item in card');
    let mobileNo = formatMobileNumber(item?.cellNumber);
    let emr = item?.emrNo?.split('/')
  
    return (
      <View
        style={[styless.searchCard, {paddingHorizontal: moderateScale(10)}]}>
       <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>

        <Text
          style={[
            styles.H2,
            {
              fontSize: AppStyles.fontSize.HSmall,
              paddingLeft: 0,
              // width: '55%',
            },
          ]}>
          {item?.name}
        </Text>
       
   
                       {item?.emrNo ? (
                         <Text style={styles.gmr}>
                            {emr[0]}/{emr[2]}
                         </Text>
                       ) : null}
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={[
              styless.normal,
              {marginLeft: 0, fontFamily: AppStyles.fontTypes.semiBold},
            ]}>
            {mobileNo}
            {/* {mobileNo?.toString()?.substring(0, 3)}{' '}{mobileNo?.toString()?.substring(3, 6)}{' '}
            {mobileNo?.toString()?.substring(6, 9)}{' '}
            {mobileNo?.toString()?.substring(9, 13)} */}
          </Text>
          <Text style={[styles.normal, {marginLeft: 0}]}>
            {item?.age}
            {item?.age && ','}
            {item?.gender}
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text style={[styles.normal, {marginLeft: 0}]}>Previous Dues</Text>
          <Text
            style={[
              styles.normal,
              {marginLeft: 0, color: AppStyles.color.danger},
            ]}>
            {item?.patientBalanceAmount?.toLocaleString()}
          </Text>
        </View>

        <View
          style={[
            {
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            },
          ]}>
          <TouchableOpacity
            onPress={onPressPaid}
            style={[
              {
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: moderateScale(15),
                borderWidth: 1,
                borderColor: AppStyles.color.greyoutline,
                paddingHorizontal: moderateScale(10),
                paddingVertical: moderateScale(5),
                width: '47%',
              },
            ]}>
            <MaterialCommunityIcons
              name="wallet-outline"
              size={moderateScale(20)}
              color={AppStyles.color.bluePrimary}
            />
            <Text
              style={[
                styles.normal,
                {
                  marginLeft: moderateScale(5),
                  fontSize: moderateScale(14),
                  color: AppStyles.color.bluePrimary,
                  fontFamily: AppStyles.fontTypes.semiBold,
                },
              ]}>
            Pay  
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onPressContact}
            style={[
              {
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: moderateScale(15),
                borderWidth: 1,
                borderColor: AppStyles.color.greyoutline,
                paddingHorizontal: moderateScale(10),
                paddingVertical: moderateScale(5),
                width: '47%',
              },
            ]}>
            <MaterialCommunityIcons
              name="phone-message-outline"
              size={moderateScale(20)}
              color={AppStyles.color.bluePrimary}
            />
            <Text
              style={[
                styles.normal,
                {
                  marginLeft: moderateScale(5),
                  fontSize: moderateScale(14),
                  color: AppStyles.color.bluePrimary,
                  fontFamily: AppStyles.fontTypes.semiBold,
                },
              ]}>
              Contact
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const RenderFooter = () => {
    return patients?.loading && patients.pageNumber > 1 ? (
      <View style={{bottom: 20}}>
        <ActivityIndicator size={'small'} color={AppStyles.color.bluePrimary} />
      </View>
    ) : null;
  };

  const rb1 = useRef();
  const lowHigh = useRef();
  return (
    <Layout style={{flex: 1}}>
      <View
        style={[
          {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            // paddingHorizosntal: moderateScale(15),
            // paddingVertical: moderateScale(10),
          },
        ]}>
        <View style={[{width: '85%'}]}>
          <SearchBar
            searchPhrase={searchQuery}
            setSearchPhrase={text => handleSearch(text, unpaidPatients, sortId)}
            clicked={clicked}
            setCLicked={setClicked}
            onCancel={onCancel}
          />
        </View>
        <View style={[{width: '12%', marginTop: moderateScale(5)}]}>
          <TouchableOpacity
            onPress={() => {
              lowHigh?.current?.open();
            }}>
            <Sort />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView>
        {filteredList?.length > 0 &&
          filteredList?.map((item, index) => {
            return (
              <NewCard
                item={item}
                onPressContact={() => {
                  setSelectedPatient(item);

                  contactRef?.current?.open();
                }}
                onPressPaid={() => {
                  setSelectedPatient(item);
                  setPendingAmount(item?.patientBalanceAmount);
                  setCollectedAmount(
                    item?.patientBalanceAmount?.toLocaleString(),
                  );
                  rb1?.current?.open();
                }}
              />
            );
          })}
      </ScrollView>
      <RBSheeet refRBSheet={rb1} height={moderateScale(350)}>
        <ColectPayment a={selectedPatient} />
      </RBSheeet>
      <RenderFooter />
      <RBSheeet refRBSheet={contactRef} height={moderateScale(250)}>
        <ContactUser />
      </RBSheeet>
      <RenderFooter />
      <RBSheet
        ref={lowHigh}
        closeOnPressBack={true}
        closeOnPressMask={true}
        closeOnDragDown
        // onClose={() => {
        //   setCountryData(phonenum.current.getPickerData());
        //   setFocusNum(false);
        // }}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: styless.container,
        }}>
        <Text style={[styles.t1, styless.heading]}>Sort By</Text>

        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          contentContainerStyle={{
            paddingBottom: verticalScale(30),

            // backgroundColor: 'red',
          }}>
          {filter?.map((item, index) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  setSortId(item?.id);
                  handleSearch(searchQuery, filteredList, item?.id);
                  lowHigh?.current?.close();
                  // phonenum.current.setValue(item?.dialCode);
                  // countryRBSheet.current.close();
                  // setCountryData(phonenum.current.getPickerData());
                  // setFocusNum(false);
                }}
                key={index}
                style={[
                  styless.stateWrapper,
                  item?.id === sortId &&  {
                    backgroundColor:
                    AppStyles.color.bluePrimary3,
                      borderColor:AppStyles.color.bluePrimary,
                    borderWidth: 1,
                  },
                ]}>
                <View style={styless.round}>
                  <MaterialCommunityIcons
                    color={AppStyles.color.bluePrimary}
                    name={item?.id === 2 ? 'trending-up' : 'trending-down'}
                    size={moderateScale(24)}
                  />
                  {/* <Image
                    source={item?.image}
                    style={{borderWidth: 1, width: '100%', height: '100%'}}
                    resizeMode="cover"
                  /> */}
                </View>
                <View style={styless.row}>
                  <Text style={[styless.stateName, styless.left]}>
                    {item?.label}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </RBSheet>
    </Layout>
  );
};

export default PendingPayments;

const styless = StyleSheet.create({
  card: {
    height: '60%',
    width: wp(90),
    alignSelf: 'center',
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    flexDirection: 'row',
    borderBottomEndRadius: 0,
  },
  cardin1: {
    width: '70%',
    height: '50%',
  },
  cardMain: {
    width: wp(90),
    height: hp(18),
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    borderWidth: 1,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 25,
    marginVertical: 10,
  },
  searchCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    alignSelf: 'center',
    paddingBottom: moderateScale(15),
    marginBottom: moderateScale(15),
  },
  heading: {
    fontSize: AppStyles.fontSize.HSmall,
    marginVertical: moderateScale(10),
    alignSelf: 'center',
  },
  summaryCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(23),
    alignSelf: 'center',
    flexDirection: 'row',
  },
  stateName: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    textAlign: 'center',
    marginLeft: moderateScale(20),
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '50%',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '80%',
    // backgroundColor,
  },
  stateWrapper: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: moderateScale(5),
    marginHorizontal: moderateScale(20),
    borderRadius: moderateScale(8),
    padding: moderateScale(10),
  },
  left: {
    width: '75%',
    alignSelf: 'flex-start',
    textAlign: 'left',
  },
});
