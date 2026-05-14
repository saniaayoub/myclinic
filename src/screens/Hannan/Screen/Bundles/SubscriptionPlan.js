import {useNavigation} from '@react-navigation/native';
import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {useDispatch, useSelector} from 'react-redux';
import {useApi} from '../../../../api';
import {AppStyles} from '../../../../AppStyles';
import CustomButton from '../../../../components/Button';
import {
  GET_SUBSCRIPTION,
  getSubscriptions,
  setLoader,
} from '../../../../redux/actions';
import AvailedPackage from '../../Component/AvailedPackage';
import Icon from '../../Component/Icon';
import PMBottomSheet from '../../Component/PMBottomSheet';
import WebViewThatOpensLinksInNavigator from '../../../../components/WebView';
import {validation} from '../../../../api/customtest';

const SubscriptionPlan = () => {
  const refRBSheet = useRef();
  const navigation = useNavigation();
  const api = useApi();
  const dispatch = useDispatch();

  const [box, setBox] = useState(0);
  const [mySubs, setmySubs] = useState();
  const [show, setShow] = useState(false);
  const [icon, setIcon] = useState(false);
  const [charges, setCharges] = useState();
  const [activeButton, setActiveButton] = useState(1);
  const [subscriptionData, setSubscriptionData] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [allHandler, setallHandler] = useState(['application']);
  const [smspackageAmount, setSmspackageAmount] = useState(null);
  const [showSubscription, setshowSubscription] = useState(false);
  const [subscriptionSMSData, setSubscriptionSMSData] = useState([]);
  const [selectedSubscription, setSelectedSubscription] = useState({});
  const [webView, setWebView] = useState(false);
  const [url, setUrl] = useState('');
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // getStatus();
      setBox(1);
      setIcon(false);
      fetchPackage();
      fetchSMSPackage();
      getSubs();
      setUrl('');
      setActiveButton(1);
      setSelectedPackage(null);
      setSmspackageAmount(null);
      setSubscriptionSMSData([]);
      setSelectedSubscription({});
    });

    return unsubscribe;
  }, [navigation]);
  useEffect(() => {
    subscriptionData?.map(e => {
      if (e?.packagePeriod === 'Half Yearly') {
        setBox(e?.packageID);
        setSelectedSubscription(e);
      }
    });
  }, [subscriptionData]);
console.log(mySubs,'mysubs')
  useEffect(() => {
    fetchSMSPackage();
    getSubs();
    fetchPackage();
  }, []);

  const active = () => {
    setShow(!show);
  };

  const bundlePress = () => {
    setIcon(!icon); // Toggle the selection of the SMS bundle
    if (!icon) {
      setSmspackageAmount(null);
      setSelectedPackage(null); // Deselect if already selected
      setallHandler(['application']);
    }
  };

  const activeBox = id => {
    setBox(id);
  };

  const activeSMS = (id, smsAmount) => {
    if (selectedPackage === id) {
      setSelectedPackage(null); // Deselect if already selected
      // setallHandler(['application']);
    } else {
      setSelectedPackage(id); // Select the new package
      // setallHandler(['application', 'sms']);
    }

    if (smspackageAmount === smsAmount) {
      setSmspackageAmount(null); // Deselect if already selected
      // setallHandler(["application"]);
    } else {
      setSmspackageAmount(smsAmount); // Select the new package
      // setallHandler(["application", "sms"]);
    }
  };
  const addMergeSubscriptions = async () => {
    const paymentMethod = activeButton === 1 ? 'Cash' : 'Card';
    console.log({
      paymentMethod: paymentMethod,
      packageId: box,
      smsPackageId: selectedPackage,
    });
    await api
      .addMergeSubscription({
        paymentMethod: paymentMethod,
        packageId: box,
        smsPackageId: selectedPackage,
      })
      .then(res => {
        console.log('addMergeSubscription', res);
        validation({
          response: res?.data,
          onResCode200: () => {
            if (paymentMethod === 'Cash') {
              Alert.alert('Request Generated', 'Cash Payment Pending ', [
                {text: 'OK'},
              ]);
              navigation.goBack();
            }
            setUrl(res?.data?.body?.formUrl);

            setSelectedPackage(null);
            setSmspackageAmount(null);

            refRBSheet?.current?.close();
            setBox(1);
            getSubs();
          },
        });
      });
    // try {
    //   if(response?.headers?.code==200){
    //     console.log('aa')

    //   }
    // } catch (error) {
    //   console.log('error', error)
    // }

    console.log('first');
    //     if(response?.headers?.code==200){
    // console.log('aa')
    //   }
  };

  const fetchPackage = () => {
    api
      .getPackages()
      .then(res => {
        const data = res.data;
        console.log('My Subscription Data', data);
        setSubscriptionData(data.body.packages.row);
        setCharges(data.body);
      })
      .catch(err => {
        console.log('My Eroor', err);
      });
  };

  const fetchSMSPackage = () => {
    api
      .getSMSPackages()
      .then(res => {
        console.log(
          selectedSubscription,
          'My SMS Subscription Data',
          res.data.body.packages.row,
          subscriptionData,
        );
        const data = res.data.body.packages.row;

        setSubscriptionSMSData(data);

        const charges = res.data.body;
      })
      .catch(err => {
        console.log('My Eroor', err);
      });
  };

  const handlePresses = buttonId => {
    setActiveButton(buttonId);
    console.log(buttonId, 'jj');
  };

  const addSubs = async pkg => {
    dispatch(setLoader(true));
    const paymentMethod = activeButton === 1 ? 'Cash' : 'Card';
    refRBSheet?.current?.close();
    try {
      let res = await api.addSubscription({
        PackageId: pkg,
        PaymentMode: paymentMethod,
      });

      console.log(res?.data, 'added');

      if (selectedPackage !== null) {
        addSmsApi();
      }
    } catch (err) {
      console.log('MY ERROR', err);
      return err?.data;
    } finally {
      dispatch(setLoader(false));
    }
  };

  const addSmsApi = async () => {
    const paymentMethod = activeButton === 1 ? 'Cash' : 'Card';

    try {
      const res = await api.addSMSSubscription({
        PackageId: selectedPackage,
        PaymentMode: paymentMethod,
      });

      console.log(res?.data, 'smsssss');
      getSubs();

      navigation?.goBack();
    } catch (error) {
      console.log(error, 'hhhhsasas');
    }
  };
  const correctFunction = () => {
    const paymentMethod = activeButton === 1 ? 'Cash' : 'Card';

    api
      .addSubscription({
        packageId: box,
        paymentMode: paymentMethod,
      })
      .then(res => {
        if (res?.headers?.code == 200) {
          console.log(res?.data);
          if (selectedPackage) {
            api
              .addSMSSubscription({
                packageID: selectedPackage,
                paymentMethod: paymentMethod,
              })
              .then(resp => {
                if (resp?.headers?.code == 200) {
                  // navigation?.goBack()
                  console.log(resp?.data);
                }
              })
              .catch(err => {
                console.log(err);
              });
            //  Alert.alert('Subscription added successfully')
          } else {
            Alert.alert('Subscription added successfully');
            // navigation?.goBack()
          }
          getSubs();
        }
      })
      .catch(err => {
        console.log(err);
      });
    refRBSheet.current.close();

    // dispatch(setLoader(false))
  };
  const sendAllSubscriptionAndSMSPackage = async () => {
    const paymentMethod = activeButton === 1 ? 'Cash' : 'Card';

    const AllSms = await Promise.allSettled(
      allHandler.map(async handler => {
        let result = false;

        if (handler == 'sms' && selectedPackage != null) {
          console.log('mai chaal');
          result = await addSMSSubs(selectedPackage, paymentMethod);
        } else {
          console.log('first');
          // result = await addSubs(box,paymentMethod);
        }

        if (result) {
          console.log(result);
          if (result.headers.code == 200) return '';
          else return result.header.msg;
        } else {
          // return 'Unable to create subscriptions. Please try again.';
        }
      }),
    );

    const checkAPI = AllSms.filter(function (promise) {
      return promise.value !== '';
    });

    // if (checkAPI.length > 0) {
    //   Alert.alert(checkAPI[0].value);
    // } else {
    //   console.log('Sucess TEST');

    //   if (paymentMethod === 'Cash') {
    //     Alert.alert('Request Generated', 'Cash Payment Pending ', [
    //       {text: 'OK'},
    //     ]);
    //   } else if (paymentMethod === 'Card') {
    //     // Alert.alert('CARD', 'Card Payment Pending ', [{text: 'OK'}]);
    //   }

    //   getSubs();
    // }

    refRBSheet.current.close();
  };

  //                                                                   ADD SMS SUBSCRIPTION                                                          //

  const addSMSSubs = async (selectedPackage, paymentMethod) => {
    dispatch(setLoader(true));

    try {
      const res = await api.addSMSSubscription({
        packageID: selectedPackage,
        paymentMethod: paymentMethod,
      });

      return res.data;
    } catch (err) {
      return err?.data;
    } finally {
      dispatch(setLoader(false));
    }
  };

  //                                                                   GET  SUBSCRIPTION                                                     //

  const getSubs = () => {
    dispatch(setLoader(true));

    api
      .getSubscription({pageNumber: 1, pageSize: 200, isPaid: null})
      .then(res => {
        console.log('get subs', res?.data);
        const data = res.data.body?.data;
        console.log(
          data?.filter(e => e?.isPaid === true),
          'data',
        );
        setmySubs(data);
        // dispatch({type: GET_SUBSCRIPTION, payload: data});
        dispatch(getSubscriptions(data));
      })
      .catch(err => {
        console.log('My  SUBSCRIPTION ERROR====>>>', err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const calculateAgo = endDate => {
    var a = new Date(endDate);
    return moment(a).fromNow();
  };

  //                                                                   Delete Subsrcription                                              //

  const deleteSubs = subscriptionID => {
    dispatch(setLoader(true));
    api
      .deleteSubscription({subscriptionID: subscriptionID})
      .then(res => {
        const data = res.data;
        getSubs();
      })
      .catch(err => {
        console.log('My SMS SUBSCRIPTION ERROR====>>>', err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const showAll = () => {
    setshowSubscription(!showSubscription);
  };

  const filteredArray = mySubs
    ? mySubs?.filter(
        item => item?.isPaid === false && item?.isCancelled === false,
      )
    : [];

  return url === '' ? (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        justifyContent: 'space-between',
      }}>
      <ScrollView>
        {mySubs && filteredArray?.length > 0 ? (
          <View style={styles.collapsableView}>
            <Text style={styles.subscriptionStyle}>
              Pending Subscriptions <Text>({filteredArray?.length})</Text>
            </Text>
            <TouchableOpacity onPress={showAll}>
              {showSubscription ? (
                <Feather
                  name={'chevron-up'}
                  size={moderateScale(20)}
                  color={AppStyles.color.bluePrimary}
                />
              ) : (
                <Feather
                  name={'chevron-down'}
                  size={moderateScale(20)}
                  color={AppStyles.color.bluePrimary}
                />
              )}
            </TouchableOpacity>
          </View>
        ) : null}

        {showSubscription ? (
          <View>
            {mySubs?.map(item => {
              return !item?.isPaid && !item.isCancelled ? (
                <View
                  key={item?.subscriptionID}
                  style={{marginHorizontal: scale(10)}}>
                  <View style={styles.requestView}>
                    {/* <Text>{item.subscriptionID}</Text> */}

                    <View style={styles.request}>
                      <View style={{width: '20%'}}>
                        <Icon
                          IconType={'MaterialCommunityIcons'}
                          iconName={
                            item?.paymentMethod === 'Card'
                              ? 'credit-card-outline'
                              : 'cash-multiple'
                          }
                          iconViewStyle={{
                            backgroundColor: 'white',
                            borderWidth: 1,
                            borderRadius: 4,
                            borderColor: AppStyles.color.greyoutline,
                            marginLeft: scale(10),
                          }}
                        />
                      </View>
                      <View style={{width: '80%', paddingRight: scale(10)}}>
                        <Text style={styles.paymentStyle}>
                          {item.period} Package
                        </Text>

                        {item.paymentMethod === 'Cash' ? (
                          <Text style={styles.verificationStyle}>
                            Our Sales Rep. will contact you within 24 hours for
                            Cash Collection.
                          </Text>
                        ) : (
                          <Text style={styles.verificationStyle}>
                            System Verification may take up to 24 hours to
                            process.For queries and issues raise a ticket{' '}
                          </Text>
                        )}
                      </View>
                    </View>

                    {item?.paymentMethod === 'Cash' ? (
                      <TouchableOpacity
                        onPress={() => deleteSubs(item.subscriptionID)}>
                        <Text style={styles.cancelStyle}>Cancel Request</Text>
                      </TouchableOpacity>
                    ) : null}
                  </View>
                </View>
              ) : null;
            })}

            {/* /> */}
          </View>
        ) : null}

        {/* {mySubs?.map((item) => {
                    return item?.isPaid ?  (

                      <AvailedPackage

                          Days={calculateAgo(item?.subscriptionEndDate)}
                          month={item.period}
                          onPressSubscriptionPackage={() => navigation.navigate("SubscriptionHistory")}
                      />
                  ) : null
              })} */}

        {mySubs
          ?.filter(item => item?.isPaid)
          .slice(0, 1)
          .map(item => (
            <View key={item.subscriptionID}>
              <AvailedPackage
                // Days={calculateAgo(item?.subscriptionStartDate)}

                Days={calculateAgo(item?.subscriptionEndDate)}
                month={item.subscriptionNote}
                onPressSubscriptionPackage={() =>
                  navigation.navigate('SubscriptionHistory')
                }
              />
            </View>
          ))}

        <View style={{position: 'relative'}}>
          <View
            style={[
              styles.discountView,
              {
                backgroundColor:
                  box === subscriptionData[1]?.packageID
                    ? 'white'
                    : AppStyles.color.bluePrimary2,
              },
            ]}>
            <Text style={[styles.off]}>
              {`${
                (subscriptionData[1]?.packageDiscount /
                  subscriptionData[1]?.baseAmount) *
                100
              }`.substring(0, 2)}
              % Off
            </Text>
          </View>
          <View
            style={[
              styles.discount,
              {
                backgroundColor:
                  box === subscriptionData[2]?.packageID
                    ? 'white'
                    : AppStyles.color.bluePrimary2,
              },
            ]}>
            <Text style={[styles.off]}>
              {`${
                (subscriptionData[2]?.packageDiscount /
                  subscriptionData[2]?.baseAmount) *
                100
              }`.substring(0, 2)}
              % Off
            </Text>
          </View>

          <View style={styles.firstView}>
            {subscriptionData?.map(e => {
              return (
                <View key={e?.packageID}>
                  <TouchableOpacity
                    style={[
                      styles.boxStyle,
                      box === e?.packageID && styles.selectedBox,
                    ]}
                    onPress={() => {
                      setSelectedSubscription(e);
                      activeBox(e?.packageID);
                    }}>
                    <Text style={styles.text}>{e?.packagePeriod}</Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        </View>

        <View
          style={{
            marginTop: verticalScale(20),
            borderWidth: 1,
            borderColor: AppStyles.color.greyoutline,
            marginHorizontal: scale(10),
            borderRadius: moderateScale(10),
          }}>
          {subscriptionData?.map(item => {
            return (
              <View key={item?.packageID} style={styles.boxView}>
                {box === item?.packageID && (
                  <View>
                    {item.packageNote ? (
                      <View style={{position: 'relative'}}>
                        <Text style={styles.subscriptionPopular}>
                          {item.packageNote}
                        </Text>
                      </View>
                    ) : null}

                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: verticalScale(10),
                        marginHorizontal: scale(10),
                      }}>
                      <Text style={styles.title}>
                        {item.packagePeriod} Package
                      </Text>

                      {item.baseAmount !== item.packageAmount && (
                        <Text
                          style={[
                            styles.oldPrice,
                            {
                              textDecorationLine:
                                item?.baseAmount && 'line-through',
                            },
                          ]}>
                          {item?.baseAmount && 'Rs.'}{' '}
                          {(
                            item?.baseAmount +
                            charges?.activationCharges +
                            charges?.reactivationCharges
                          ).toLocaleString()}
                        </Text>
                      )}
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginHorizontal: scale(10),
                      }}>
                      {/* {item.noOfSMS===0? null: */}

                      {item.noOfSMS === 0 ? (
                        <Text></Text>
                      ) : (
                        <View>
                          <Text style={[styles.permonth]}>
                            {item.noOfSMS} Free SMS{' '}
                          </Text>

                          {item?.isSignUpPackage ? (
                            <Text style={styles.oneTimeStyle}>
                              (One Time Sign up Bonus)
                            </Text>
                          ) : null}
                        </View>
                      )}

                      <Text style={styles.title}>
                        {item.currencySymbol?.replace('     ', '')}
                        {(
                          item?.packageAmount + charges?.activationCharges
                        ).toLocaleString()}
                      </Text>
                    </View>

                    {charges?.activationCharges > 0 ? (
                      <Text
                        style={[
                          styles.oneTimeStyle,
                          {paddingHorizontal: scale(10)},
                        ]}>
                        Activation Charges: Rs. {charges?.activationCharges}{' '}
                      </Text>
                    ) : null}

                    {charges?.reactivationCharges > 0 ? (
                      <Text
                        style={[
                          styles.oneTimeStyle,
                          {paddingHorizontal: scale(10)},
                        ]}>
                        Reactivation Charges: Rs. {charges?.reactivationCharges}
                      </Text>
                    ) : null}

                    <View
                      style={{
                        borderTopWidth: 1,
                        borderColor: AppStyles.color.greyoutline,
                        marginTop: verticalScale(5),
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginHorizontal: scale(10),
                          marginVertical: verticalScale(7),
                        }}>
                        <Text style={styles.detailText}>View Detail</Text>
                        <TouchableOpacity onPress={active}>
                          {show ? (
                            <Feather
                              name="chevron-right"
                              color="#6B6F80"
                              size={20}
                            />
                          ) : (
                            <Feather
                              name="chevron-down"
                              color="#6B6F80"
                              size={20}
                            />
                          )}
                        </TouchableOpacity>
                      </View>
                    </View>

                    {show
                      ? item?.packageDetails?.map(e => {
                          return (
                            <View key={e} style={styles.circle}>
                              <FontAwesome name={'circle'} size={5} />
                              <Text style={styles.pointsText}>{e}</Text>
                            </View>
                          );
                        })
                      : null}
                  </View>
                )}
              </View>
            );
          })}
        </View>

        <View style={styles.smsStyle}>
          <Text style={styles.smsText}>SMS Bundles</Text>
          <TouchableOpacity onPress={bundlePress}>
            {icon ? (
              <Entypo
                name={'cross'}
                color={AppStyles.color.bluePrimary}
                size={30}
              />
            ) : (
              <Entypo
                name={'plus'}
                color={AppStyles.color.bluePrimary}
                size={30}
              />
            )}
          </TouchableOpacity>
        </View>

        {icon && (
          <View>
            <FlatList
              // numColumns={1}
              data={subscriptionSMSData}
              keyExtractor={item => item.packageID.toString()}
              renderItem={({item}) => (
                <TouchableOpacity
                  // onPress={() => {
                  //   setSelectedPackage(item?.packageID);
                  // }}
                  onPress={() => activeSMS(item.packageID, item.packageAmount)}
                  style={[
                    styles.packageView,
                    selectedPackage === item.packageID &&
                      styles.activeBundleStyle,
                  ]}>
                  <View>
                    {item.packageNote ? (
                      <View>
                        <Text style={styles.popular}>{item.packageNote}</Text>
                      </View>
                    ) : null}

                    <View style={styles.bundleView}>
                      <View>
                        <Text style={styles.smstitle}>
                          {item.noOfSMS} Per Month
                        </Text>
                        {selectedPackage === item.packageID && (
                          <Text style={[styles.oneTimeStyle]}>
                            {(
                              selectedSubscription?.packageDurationMonths *
                              item.noOfSMS
                            )?.toLocaleString()}{' '}
                            Total SMS
                          </Text>
                        )}
                      </View>
                      <View
                        style={{flexDirection: 'row', alignItems: 'center'}}>
                        {item.baseAmount !== item.packageAmount && (
                          <Text style={styles.old}>
                            Rs.{' '}
                            {(
                              selectedSubscription?.packageDurationMonths *
                              item.baseAmount
                            )?.toLocaleString()}
                          </Text>
                        )}
                        <Text style={styles.smstitle}>
                          Rs.{' '}
                          {(
                            selectedSubscription?.packageDurationMonths *
                            item.packageAmount
                          )?.toLocaleString()}
                        </Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        {icon && (
          <View style={styles.totalView}>
            <View style={styles.total}>
              <Text style={styles.amountText}>Subscription Amount</Text>
              <Text
                style={[styles.amountText, {width: '30%', textAlign: 'right'}]}>
                {(
                  subscriptionData.find(item => item.packageID === box)
                    ?.packageAmount +
                  charges?.activationCharges +
                  charges?.reactivationCharges
                ).toLocaleString()}
              </Text>
            </View>
            <View style={styles.total}>
              <Text style={styles.amountText}>SMS Amount</Text>
              <Text
                style={[styles.amountText, {width: '30%', textAlign: 'right'}]}>
                {smspackageAmount
                  ? (
                      selectedSubscription?.packageDurationMonths *
                      smspackageAmount
                    )?.toLocaleString()
                  : 0}{' '}
              </Text>
            </View>

            <View style={styles.total}>
              <Text style={styles.totalStyle}>Total</Text>

              <Text style={styles.totalStyle}>
                {(
                  smspackageAmount *
                    selectedSubscription?.packageDurationMonths +
                  subscriptionData?.find(item => item?.packageID === box)
                    ?.packageAmount +
                  charges?.activationCharges +
                  charges?.reactivationCharges
                ).toLocaleString()}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.buttonView}>
        <CustomButton
          align={'center'}
          title={'Choose This Plan'}
          onPress={() => refRBSheet.current.open()}
          // onPress={() => fetchSMSPackage()}
        />

        {/* <Text onPress={}>AAAAA</Text> */}

        {/* <Text onPress={() => sendAllSubscriptionAndSMSPackage()}>AAA saasddasasd</Text> */}
      </View>

      <RBSheet
        ref={refRBSheet}
        closeOnDragDown={true}
        closeOnPressMask={true}
        customStyles={{
          wrapper: {
            // backgroundColor: "transparent"
          },
          container: {
            height: '50%',

            // height: '85%',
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
        <PMBottomSheet
          Payment={'show'}
          // onPressPaymentConfirm={() => addSubs(box)}
          onPressPaymentConfirm={() => addMergeSubscriptions()}
          titleCash={'Cash'}
          onPressCashPayment={() => handlePresses(1)}
          buttonStyleCash={
            activeButton === 1 && {borderColor: AppStyles.color.bluePrimary}
          }
          titleCard={'Credit/Debit Card'}
          buttonStyleCard={
            activeButton === 2 && {borderColor: AppStyles.color.bluePrimary}
          }
          onPressCardPayment={() => handlePresses(2)}
          titleButton={activeButton === 1 ? 'Submit' : 'Next'}
        />
      </RBSheet>
    </View>
  ) : (
    <WebViewThatOpensLinksInNavigator
      url={url}
      setUrl={setUrl}
      navigation={navigation}
    />
  );
};

export default SubscriptionPlan;

const styles = StyleSheet.create({
  firstView: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: verticalScale(25),
    // backgroundColor:'red'
  },
  boxStyle: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    // height: '45%',
    // width: '30%',
    height: verticalScale(70),
    width: scale(100),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: moderateScale(5),
    marginRight: scale(8),
  },
  text: {
    color: '#191919',
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.normal,
  },
  selectedBox: {
    borderColor: AppStyles.color.bluePrimary,
    backgroundColor: AppStyles.color.bluePrimary2,
  },
  discountView: {
    borderColor: AppStyles.color.bluePrimary,
    borderWidth: 1,
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(2),
    borderRadius: moderateScale(100),
    alignSelf: 'center',
    position: 'absolute',
    top: verticalScale(10),
    zIndex: 1,
    backgroundColor: 'white',
  },
  discount: {
    borderColor: AppStyles.color.bluePrimary,
    borderWidth: 1,
    alignSelf: 'flex-end',
    borderRadius: moderateScale(100),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(2),
    zIndex: 1,
    backgroundColor: 'white',
    position: 'absolute',
    top: verticalScale(10),
    right: scale(35),
  },
  off: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.small,
  },

  //                                        Flatlist Stylessss                                   //

  flatlist: {
    marginVertical: verticalScale(10),
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginHorizontal: scale(10),
    borderRadius: moderateScale(5),
  },

  title: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.HSmall,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  oldPrice: {
    fontSize: AppStyles.fontSize.small,
    fontFamily: AppStyles.fontTypes.regular,
    // textDecorationLine: 'line-through',
    color: '#9EA2B3',
  },
  boxView: {
    // marginHorizontal:scale(10),
  },
  permonth: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    color: '#191919',
  },

  popular: {
    color: AppStyles.color.bluePrimary,
    fontSize: AppStyles.fontSize.small,
    fontFamily: AppStyles.fontTypes.semiBold,
    position: 'absolute',
    bottom: verticalScale(0),
    left: scale(1),
    zIndex: 1,
    backgroundColor: 'white',
    // backgroundColor:'red'
  },

  circle: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor:'red',
    marginHorizontal: scale(15),
  },
  pointsText: {
    color: '#6B6F80',
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    marginLeft: scale(10),
    width: '80%',
  },
  detailText: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.small,
    fontFamily: AppStyles.fontTypes.regular,
  },

  //                                                 Flatlist Stylee Finishedd!!!

  smsStyle: {
    marginHorizontal: scale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: verticalScale(10),
  },
  smsText: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },

  packageView: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    marginVertical: verticalScale(5),
    marginHorizontal: scale(10),
    borderRadius: moderateScale(5),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(10),
  },

  bundleView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  smstitle: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.semiBold,
  },

  old: {
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.regular,
    textDecorationLine: 'line-through',
    marginRight: scale(10),
  },
  activeBundleStyle: {
    borderColor: AppStyles.color.bluePrimary,
  },

  totalView: {
    marginHorizontal: scale(10),
    marginTop: verticalScale(20),
  },

  total: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  amountText: {
    color: '#6B6F80',
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
  },
  totalStyle: {
    color: '#191919',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.HSmall,
  },
  buttonView: {
    marginTop: verticalScale(10),
    marginBottom: verticalScale(20),
  },
  oneTimeStyle: {
    color: '#6B6F80',
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.verySmall,
  },
  mostPopular: {
    color: AppStyles.color.bluePrimary,
    fontSize: AppStyles.fontSize.small,
    fontFamily: AppStyles.fontTypes.semiBold,
    zIndex: 1,
    backgroundColor: 'white',
    position: 'absolute',
    top: verticalScale(98),
    left: scale(21),
  },

  subscriptionStyle: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.semiBold,
  },
  collapsableView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: scale(10),
    marginVertical: verticalScale(10),
  },

  requestView: {
    borderWidth: 1,
    borderColor: AppStyles.color.bluePrimary,
    // marginHorizontal: scale(10),
    marginVertical: verticalScale(10),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(10),
  },

  request: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  paymentStyle: {
    color: '#191919',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },

  verificationStyle: {
    color: '#6B6F80',
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  cancelStyle: {
    textAlign: 'center',
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    textDecorationLine: 'underline',
    fontSize: AppStyles.fontSize.normalSmall,
  },

  subscriptionPopular: {
    position: 'absolute',
    top: verticalScale(-12),
    backgroundColor: 'white',
    left: scale(10),
    color: AppStyles.color.bluePrimary,
    fontSize: AppStyles.fontSize.small,
    fontFamily: AppStyles.fontTypes.semiBold,
    zIndex: 1,
  },
});

// const smsBundle = [
//     {
//       id: 1,
//       sms: '250 Per Month',
//       amount: 1000,
//     },

//     {
//       id: 2,
//       sms: '500 Per Month',
//       amount: 1799,
//       old: 2000,
//       popular: 'Most Popular',
//     },

//     {
//       id: 3,
//       sms: '1000 Per Month',
//       amount: 3499,
//       old: 4000,
//     },
//   ];

//   const packages = [
//     {
//       id: 1,
//       title: 'Monthly Package',
//       permonth: '30 Free SMS (One Time)',
//       price: 1500,
//       management: 'Queue management',
//       patient: 'Patient management',
//       appointment: 'Appointment',
//       role: 'Multi-role management',
//       checkin: 'Self-patient check-in',
//       record: 'Patient medical record',
//       fee: 'Procedure fee management',
//     },
//     {
//       id: 2,
//       title: 'Half Yearly Package',
//       permonth: '60 Free SMS (One Time)',
//       price: 6500,
//       oldPrice: 500,
//       management: 'Queue management',
//       patient: 'Patient management',
//       appointment: 'Appointment',
//       role: 'Multi-role management',
//       checkin: 'Self-patient check-in',
//       record: 'Patient medical record',
//       fee: 'Procedure fee management',

//       popular: 'Most Popular',
//     },
//     {
//       id: 3,
//       title: 'Yearly Package',
//       permonth: '150 SMS per month',
//       price: 12500,
//       oldPrice: 1250046,
//       management: 'Queue management',
//       patient: 'Patient management',
//       appointment: 'Appointment',
//       role: 'Multi-role management',
//       checkin: 'Self-patient check-in',
//       record: 'Patient medical record',
//       fee: 'Procedure fee management',
//     },
//   ];
