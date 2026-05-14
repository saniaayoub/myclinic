import {useIsFocused} from '@react-navigation/native';
import {Layout, Text} from '@ui-kitten/components';
import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Octicons from 'react-native-vector-icons/Octicons';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useDispatch} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import CustomButton from '../../../components/Button';
import {setLoader} from '../../../redux/actions';
import PdfSheet from '../Statistics/pdfView';
const Subscribe = ({navigation, route}) => {
  const [paid, setPaid] = useState([]);
  const [unpaid, setUnPaid] = useState(null);
  const [history, setHistory] = useState([]);
  const [packageList, setPackagelist] = useState();
  const isFocused = useIsFocused();
  const api = useApi();
  const dispatch = useDispatch();
  const [selected, setSelected] = useState(false);
  const [showRenew, setShowRenew] = useState(false);

  useEffect(() => {
    if (isFocused) {
      getpaidSubs();
      getUnpaidSubs();
    }
  }, [isFocused]);

  useEffect(() => {
    if (isFocused) {
      getPackages();
    }
  }, [isFocused]);

  const getPackages = () => {
    dispatch(setLoader(true));
    api
      .getPackages()
      .then(res => {
        setPackagelist(res?.data?.body);
      })
      .catch(error => {
        console.log(error);
        api.sessionTimeOut(error);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const getUnpaidSubs = () => {
    dispatch(setLoader(true));
    api
      .getUnPaidSubscription()
      .then(res => {
        console.log(res.data, 'unpaid');
        // setUnPaid(null);
        setUnPaid(res?.data?.body?.rows[0]);
      })
      .catch(err => {
        console.log(err.response);
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const deleteSubs = () => {
    dispatch(setLoader(true));
    api

      .deleteSubscription({subscriptionID: unpaid?.subscriptionID})
      .then(res => {
        console.log(res.data, 'deleted');
        getUnpaidSubs();
      })
      .catch(err => {
        if (err.response.status === 403) {
          Alert.alert('You cannot delete request after 2 hours');
        }
        console.log(err.response);
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const hide = index => {
    let temp = [...selected];
    if (selected.includes(index)) {
      temp = temp.filter(elem => elem != index);
    }
    setSelected([...temp]);
  };

  const show = index => {
    setSelected([...selected, index]);
  };

  const getpaidSubs = p => {
    dispatch(setLoader(true));
    api
      .getPaidSubscription()
      .then(res => {
        console.log(res.data, 'paidddd');
        setPaid(res?.data?.body?.rows[0]);
        setHistory(res?.data?.body?.rows);

        // setCheck(moment{res?.data?.body?.rows[0]?.subscriptionNetAmount})
        // var diff=Math.abs(moment(paid?.subscriptionEndDate).toDate()- date(dateStr.replace(/-/g,'/')))
        // console.log(diff)
      })
      .catch(err => {
        console.log(err, 'paidssss');
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  useEffect(() => {
    getpaidSubs();
  }, []);

  const SubCard = ({
    icon,
    title,
    text,
    text2,
    iconName,
    onPress,
    date,
    flag,
    cross,
    borderRadius,
  }) => {
    return (
      <Layout>
        <View
          style={[
            styless.cardMain,
            {
              justifyContent: 'center',
              alignItems: 'center',
              borderWidth: iconName == 'sync' ? 0 : 1,
              backgroundColor:
                iconName == 'sync' ? AppStyles.color.bluePrimary3 : null,
            },
            icon ? {borderColor: AppStyles.color.bluePrimary} : null,
            borderRadius == false ? {borderWidth: 0} : null,
          ]}>
          <View
            style={{
              flexDirection: 'row',
              minWidth: '100%',
              alignSelf: 'center',
            }}>
            <View style={iconName !== 'sync' ? styless.square : styless.circle}>
              {iconName === 'Cash' ? (
                <MaterialCommunityIcons
                  name="cash-multiple"
                  size={moderateScale(25)}
                  color={AppStyles.color.bluePrimary}
                />
              ) : iconName == 'sync' ? (
                <FontAwesome5
                  name="sync"
                  size={moderateScale(20)}
                  color={AppStyles.color.white}
                />
              ) : iconName == 'Jazz Cash' ? (
                <Image
                  source={require('../../../assets/images/jazzcash.png')}
                  resizeMode="contain"
                  style={{width: 60, height: 40}}
                />
              ) : iconName == 'Easypaisa' ? (
                <Image
                  source={require('../../../assets/images/Easypaisa.png')}
                  resizeMode="contain"
                  style={{width: 60, height: 40}}
                />
              ) : iconName == 'Credit/Debit Card' ? (
                <MaterialCommunityIcons
                  name={'credit-card'}
                  color={AppStyles.color.bluePrimary}
                  size={moderateScale(25)}
                />
              ) : (
                <MaterialCommunityIcons
                  name="bookmark-check-outline"
                  size={moderateScale(30)}
                  color={AppStyles.color.bluePrimary}
                />
              )}
            </View>
            <View
              style={[
                {
                  width: '75%',
                  margin: AppStyles.globalPads.all,
                  marginLeft: 0,
                  marginRight: 0,
                  justifyContent: 'center',
                },
              ]}>
              <Text
                style={[
                  styles.H2,
                  {
                    fontFamily: AppStyles.fontTypes.bold,
                    fontSize: AppStyles.fontSize.normal,
                  },
                ]}>
                {title}
              </Text>

              {cross ? (
                <View style={{flexDirection: 'row'}}>
                  <Text
                    style={[
                      styles.t1,
                      {
                        color: AppStyles.color.danger,
                        fontSize: AppStyles.fontSize.normalSmall,
                        textDecorationLine: 'line-through',
                      },
                    ]}>
                    {text}
                  </Text>
                  <Text
                    style={[
                      styles.t1,
                      {
                        color: AppStyles.color.placeholder,
                        fontSize: AppStyles.fontSize.normalSmall,
                      },
                    ]}>
                    {text2}
                  </Text>
                </View>
              ) : (
                <Text
                  style={[
                    styles.t1,
                    {
                      color: AppStyles.color.placeholder,
                      fontSize: AppStyles.fontSize.normalSmall,
                    },
                  ]}>
                  {text}
                </Text>
              )}

              {date ? (
                <Text
                  style={[
                    styles.t1,
                    {
                      color: AppStyles.color.placeholder,
                      fontSize: AppStyles.fontSize.normalSmall,
                    },
                  ]}>
                  {date}
                </Text>
              ) : null}
            </View>
            {flag ? null : (
              <TouchableOpacity onPress={onPress}>
                <View
                  style={[
                    {marginLeft: -hp(4), justifyContent: 'center', flex: 1},
                  ]}>
                  <AntDesign
                    name={'arrowright'}
                    size={moderateScale(22)}
                    color={AppStyles.color.placeholder}
                  />
                </View>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Layout>
    );
  };

  const SubViews = ({
    icon,
    title,
    text,
    iconName,
    width,
    flag,
    marginL,
    marginT,
    hide,
    days,
  }) => {
    return (
      <Layout>
        <View
          style={[
            styless.cardMain,
            {
              marginBottom: hp(2),
              justifyContent: 'center',
              alignItems: 'center',
              paddingVertical: hp(2),
            },
            width ? {width: width} : null,
            marginL ? {marginLeft: 0} : null,
            marginT ? {marginTop: 0} : null,
          ]}>
          <View
            style={[
              {
                flexDirection: 'row',
                width: '100%',
                alignSelf: 'center',
              },
            ]}>
            <View
              style={[
                {
                  width: '70%',
                  // margin: AppStyles.globalPads.all,
                  marginLeft: 0,
                  marginRight: 0,
                  justifyContent: 'center',
                },
                flag ? {width: '70%'} : {width: '90%'},
              ]}>
              <Text
                style={[
                  styles.textSmall,
                  {
                    color: AppStyles.color.placeholder,
                    fontFamily: AppStyles.fontTypes.bold,
                    fontSize: AppStyles.fontSize.small,
                    marginLeft: AppStyles.globalPads.all,
                  },
                ]}>
                {title}
              </Text>
              <Text style={[styles.t1, {fontFamily: AppStyles.fontTypes.bold}]}>
                {text}
              </Text>
            </View>
            {icon ? null : (
              <TouchableOpacity>
                <View style={[{justifyContent: 'center', flex: 1}]}>
                  <AntDesign
                    name={'arrowright'}
                    size={22}
                    color={AppStyles.color.placeholder}
                  />
                </View>
              </TouchableOpacity>
            )}
            {flag ? (
              flag ? (
                <Days
                  color={'blue'}
                  days={moment(days).diff(moment(), 'days') + 1}
                />
              ) : (
                <Days color={'red'} days={22} />
              )
            ) : null}
          </View>
        </View>
      </Layout>
    );
  };

  const Days = ({color, days}) => {
    return (
      <View
        style={[
          {
            alignSelf: 'center',
            marginLeft: -20,
            borderRadius: 25,
            backgroundColor:
              color == 'blue'
                ? AppStyles.color.bluePrimary3
                : AppStyles.color.inputBgDanger,
            paddingHorizontal: moderateScale(20),
            paddingBottom: moderateScale(5),
          },
        ]}>
        <View
          style={{
            flexDirection: 'row',
            marginHorizontal: 2,
            justifyContent: 'space-evenly',
            alignItems: 'center',
          }}>
          <Image
            source={
              color == 'blue'
                ? require('../../../assets/images/dot.png')
                : require('../../../assets/images/redDot.png')
            }
            resizeMode="cover"
            style={{
              width: 10,
              height: 10,
              marginTop: hp(0.5),
              marginRight: moderateScale(5),
            }}
          />
          {/* <Entypo
          name="dot-single"
          size={40}
          color={AppStyles.color.bluePrimary}
        /> */}
          <Text
            style={[
              styles.textSmall,
              {
                color:
                  color == 'blue'
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.danger,
                fontFamily: AppStyles.fontTypes.bold,
              },
            ]}>
            {days} Days
          </Text>
        </View>
      </View>
    );
  };
  const HistoryView = ({title, text, index}) => {
    return (
      <Layout>
        <View
          style={[
            styless.cardMain,
            {
              marginTop: 0,
              justifyContent: 'center',
              alignItems: 'center',
            },
          ]}>
          <View
            style={{
              flexDirection: 'column',

              width: '100%',
            }}>
            <TouchableOpacity
              onPress={() => {
                setSelected(!selected);
              }}
              style={[
                {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  padding: AppStyles.globalPads.all,
                },
              ]}>
              <Text
                style={[
                  styles.t1,
                  {paddingLeft: 0, fontFamily: AppStyles.fontTypes.bold},
                ]}>
                {title}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setSelected(!selected);
                }}>
                <View style={[{justifyContent: 'center'}]}>
                  <MaterialIcons
                    name={
                      selected ? 'keyboard-arrow-down' : 'keyboard-arrow-right'
                    }
                    size={moderateScale(25)}
                    color={AppStyles.color.placeholder}
                  />
                </View>
              </TouchableOpacity>
            </TouchableOpacity>

            {selected ? <History /> : null}
          </View>
        </View>
      </Layout>
    );
  };

  const SubscriptionRenew = ({title, text, index}) => {
    return (
      <View
        style={[
          styless.cardMain,
          {
            marginTop: 0,
            marginBottom: moderateScale(30),
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}>
        <View
          style={{
            flexDirection: 'column',
            width: '100%',
          }}>
          <TouchableOpacity
            onPress={() => {
              setShowRenew(!showRenew);
            }}
            style={[
              {
                flexDirection: 'row',
                justifyContent: 'space-between',
                padding: AppStyles.globalPads.all,
                paddingBottom: showRenew ? 0 : moderateScale(20),
              },
            ]}>
            <Text
              style={[
                styles.t1,
                {paddingLeft: 0, fontFamily: AppStyles.fontTypes.bold},
              ]}>
              {title}
            </Text>
            <TouchableOpacity
              onPress={() => {
                setShowRenew(!showRenew);
              }}>
              <View style={[{justifyContent: 'center'}]}>
                <MaterialIcons
                  name={
                    showRenew ? 'keyboard-arrow-down' : 'keyboard-arrow-right'
                  }
                  size={moderateScale(25)}
                  color={AppStyles.color.placeholder}
                />
              </View>
            </TouchableOpacity>
          </TouchableOpacity>

          {showRenew ? <SubRenew /> : null}
        </View>
      </View>
    );
  };

  const [pdf, setPdf] = useState();
  const getSale = id => {
    dispatch(setLoader(true));
    api
      .getSaleReceipt({subscriptionID: id})
      .then(res => {
        console.log(res.data.body);
        navigation.navigate('HistoryPDF', {source: res.data.body});
        // setPdf(res.data.body);
      })
      .catch(error => {
        console.log(error.response);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const refRBSheet = useRef();
  const BottomSheet = () => {
    return (
      <RBSheet
        ref={refRBSheet}
        closeOnDragDown={true}
        closeOnPressMask={false}
        customStyles={{
          wrapper: {
            // backgroundColor: "transparent"
          },
          container: {
            height: '60%',
            width: '100%',
            borderTopLeftRadius: 15,
            borderTopRightRadius: 15,
          },
          draggableIcon: {
            backgroundColor: '#3E414C',
            width: '25%',
            height: '2.5%',
          },
        }}>
        {pdf ? (
          <ScrollView
            contentContainerStyle={{
              backgroundColor: '#fff',
              paddingBottom: 150,
            }}>
            <TouchableWithoutFeedback>
              <PdfSheet sourcee={pdf} />
            </TouchableWithoutFeedback>
          </ScrollView>
        ) : null}
      </RBSheet>
    );
  };

  console.log(history, 'jjj');
  const History = () => {
    return (
      <>
        {history?.map(e => {
          return (
            <SubCard
              // icon
              borderRadius={false}
              flag={e?.subscriptionType === 'Trial' ? true : false}
              title={e?.subscriptionNote}
              text={'Rs. ' + e?.subscriptionGrossAmount?.toLocaleString()}
              iconName={'Cash'}
              onPress={() => {
                getSale(e?.subscriptionID);

                // navigation.navigate('PaymentConfirmation', {data: e});
              }}
              date={
                moment(e?.subscriptionStartDate).format('DD-MMM-YYYY') +
                ' Till ' +
                moment(e?.subscriptionEndDate).format('DD-MMM-YYYY')
              }
            />
          );
        })}
      </>
    );
  };
  console.log(packageList, 'pkg');
  const SubRenew = () => {
    return (
      <>
        {unpaid ? null : (
          <View>
            {packageList?.packages?.row?.map(e => {
              return (
                <SubCard
                  borderRadius={false}
                  title={e?.packageName}
                  text={
                    'Rs. ' +
                    `${
                      e?.baseAmount +
                      packageList?.activationCharges +
                      packageList?.reactivationCharges
                    }`?.toLocaleString()
                  }
                  onPress={() => {
                    navigation.navigate('PaymentConfirmation', {data: e});
                  }}
                  cross={e?.baseAmount === e?.packageAmount ? false : true}
                  text2={
                    'Rs. ' +
                    `${
                      e?.packageAmount +
                      packageList?.activationCharges +
                      packageList?.reactivationCharges
                    }`?.toLocaleString()
                  }
                />
              );
            })}
          </View>
        )}
      </>
    );
  };
  const TrialMsg = () => {
    return (
      <View style={{padding: moderateScale(20), paddingTop: 0}}>
        <View
          style={[
            {
              marginVertical: 10,
              borderRadius: 8,
              flexDirection: 'row',
              borderWidth: 1,
              padding: AppStyles.globalPads.all - 10,
              justifyContent: 'flex-start',
              width: '100%',
              marginVertical: 15,
              borderColor: AppStyles.color.greyoutline,
            },
          ]}>
          <View
            style={[
              {
                width: '65%',
                flexDirection: 'row',
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
                marginHorizontal: moderateScale(10),
              },
            ]}>
            <Octicons
              name={'dot-fill'}
              size={moderateScale(18)}
              color={
                moment(paid?.subscriptionEndDate).diff(moment(), 'days') + 1 <=
                15
                  ? 'red'
                  : 'green'
              }
              style={{marginTop: 4}}
            />
            <Text
              style={[
                {
                  fontFamily: AppStyles.fontTypes.regular,
                  color: AppStyles.color.placeholder,
                  textAlign: 'left',
                  paddingLeft: wp(2),
                  fontSize: AppStyles.fontSize.normalSmall,
                },
              ]}>
              Subscription will expire in{' '}
              {moment(paid?.subscriptionEndDate).diff(moment(), 'days') + 1}{' '}
              days
            </Text>
          </View>

          {/* <TouchableOpacity
          onPress={() => {
            navigation.navigate('Subscriptions');
          }}
          style={[
            {
              width: '35%',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              alignItems: 'flex-start',
            },
          ]}>
          <Text
            style={[
              styles.t1,
              {
                color: AppStyles.color.bluePrimary,
                textAlign: 'center',
                fontFamily: AppStyles.fontTypes.semiBold,
                fontSize: AppStyles.fontSize.normal,
              },
            ]}>
            Subscribe
          </Text>
          <View style={{marginTop: moderateScale(7)}}>
            <Feather
              name={'chevron-right'}
              color={AppStyles.color.bluePrimary}
              size={moderateScale(20)}
              />
          </View>
        </TouchableOpacity> */}
        </View>
      </View>
    );
  };
  return (
    <Layout style={{flex: 1}}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(5)}}>
        {/* {unpaid ? (
          
          
          ) : null} */}
        {unpaid ? (
          <View style={{marginTop: hp(3)}}>
            <Text style={[styles.t1, {fontFamily: AppStyles.fontTypes.bold}]}>
              Request Details
            </Text>
            <SubCard
              icon={true}
              title={`${unpaid?.paymentMethod} Request Generated`}
              iconName={unpaid?.paymentMethod}
              text={`${
                unpaid?.paymentMethod === 'Cash'
                  ? 'Our Sales Rep. will contact you within 24 hours for Cash Collection'
                  : 'Your payment is being processed ,We appreciate your patience '
              }`}
              flag={true}
            />
            <SubViews
              // marginT={moderateScale(-100)}
              icon
              title={'Subscription Type'}
              // flag={true}
              // days={unpaid?.subscriptionEndDate}
              text={unpaid?.subscriptionNote}
              width={wp(90)}
            />
            <View
              style={[
                {
                  flexDirection: 'row',
                  alignSelf: 'center',
                  width: '90%',
                  justifyContent: 'space-between',
                },
              ]}>
              <SubViews
                icon
                title={'Gross Amount'}
                marginT
                marginL
                text={`Rs. ${unpaid?.subscriptionGrossAmount?.toLocaleString()}`}
                width={wp(42)}
              />
              <SubViews
                icon
                title={'Discount Applied'}
                marginT
                marginL
                text={`Rs. ${unpaid?.subscriptionDiscountAmount?.toLocaleString()}`}
                width={wp(42)}
              />
            </View>
          </View>
        ) : null}
        {paid ? (
          <>
            <Text
              style={[
                styles.t1,
                {
                  fontFamily: AppStyles.fontTypes.bold,
                  marginTop: moderateScale(20),
                },
              ]}>
              Subscription Details
            </Text>
            <SubViews
              title={`Subscription valid till `}
              text={`${moment(paid?.subscriptionEndDate).format('DD/MM/YYYY')}`}
              // text={`No of days remaining = ${moment(paid?.subscriptionEndDate).diff(moment(), 'days') + 1}`}
              icon
              days={paid?.subscriptionEndDate}
              flag={true}
            />
          </>
        ) : null}
        {paid ? <TrialMsg /> : null}
        {!unpaid?.isPaid ? null : (
          <>
            <Text
              style={[
                styles.H2,
                {
                  color: AppStyles.color.textColor,
                  paddingLeft: AppStyles.globalPads.onlyLeft,
                },
              ]}>
              Renew
            </Text>
            <SubCard
              icon={true}
              title={'Subscription Renewed'}
              iconName={'sync'}
              text={'Congrats! Your plan will activate from March 12th.'}
            />
          </>
        )}

        {unpaid?.paymentMethod ? null : (
          <SubscriptionRenew
            title={'Subscription Renew'}
            text={
              'Lorem ipsum dolor sit amet consectetur. Cursus nisl purus tempor sapien est. Integer sed viverra pellentesque orci erat viverra hendrerit duis cursus. '
            }
          />
        )}
        <HistoryView
          title={'Subscription History'}
          text={
            'Lorem ipsum dolor sit amet consectetur. Cursus nisl purus tempor sapien est. Integer sed viverra pellentesque orci erat viverra hendrerit duis cursus. '
          }
        />

        {/* {paid ? <Text style={{padding:AppStyles.globalPads.all,
        fontFamily:AppStyles.fontTypes.semiBold,
        color:AppStyles.color.bluePrimary
        }}>Subscription will end on {moment(paid?.subscriptionEndDate).toDate().toDateString()} at  
        {moment(paid?.subscriptionEndDate).toDate().toLocaleTimeString()}</Text> :null} */}
      </ScrollView>
      {unpaid && unpaid?.paymentMethod === 'Cash' ? (
        <View style={{bottom: hp(2), width: '100%'}}>
          <CustomButton
            textColor={AppStyles.color.danger}
            color={AppStyles.color.white}
            title={'Delete Request'}
            marginB={20}
            Width={'90%'}
            align={'center'}
            marginT={hp(5)}
            Height={moderateScale(45)}
            onPress={() => {
              deleteSubs();
            }}
            fontSize={AppStyles.fontSize.normalSmall}
          />
        </View>
      ) : null}
    </Layout>
  );
};

export default Subscribe;

const styless = StyleSheet.create({
  card: {
    height: '60%',
    width: wp(90),
    // borderWidth:1,
    alignSelf: 'center',
    // margin:25,
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    // borderBottomWidth:1,
    flexDirection: 'row',
    borderBottomEndRadius: 0,

    // borderColor:'#000'
  },
  cardin1: {
    // flexBasis:'row',
    width: '70%',
    height: '50%',

    // borderWidth:1
  },
  cardMain: {
    width: wp(90),
    // minHeight: hp(12),
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    borderWidth: 1,
    alignSelf: 'center',
    marginTop: 15,
  },
  searchCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(20),
    alignSelf: 'center',
  },
  summaryCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(25),
    alignSelf: 'center',
    flexDirection: 'row',
  },
  square: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    borderRadius: 3,
    padding: 4,
    margin: AppStyles.globalPads.all,
    width: moderateScale(60),
    height: moderateScale(60),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 0,
    alignSelf: 'center',
  },
  circle: {
    borderRadius: moderateScale(50 / 2),
    backgroundColor: AppStyles.color.bluePrimary,
    padding: 3,
    margin: AppStyles.globalPads.all,
    width: moderateScale(50),
    height: moderateScale(50),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 0,
    alignSelf: 'center',
  },
  pdf: {
    flex: 1,
    width: wp(100),
    height: hp(100),
  },
});
