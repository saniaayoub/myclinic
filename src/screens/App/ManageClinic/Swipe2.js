import React, {memo} from 'react';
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
import {SwipeListView} from 'react-native-swipe-list-view';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {setSendNextData} from '../../../redux/actions';
import {moderateScale} from 'react-native-size-matters';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import Ellipse from '../../../assets/images/Ellipse.svg';
import Ellipse2 from '../../../assets/images/Ellipse2.svg';

const AddFees = ({billItemsList}) => {
  return (
    <ScrollView
      horizontal
      scrollToOverflowEnabled={true}
      overScrollMode="always"
      contentContainerStyle={{
        paddingRight: wp(3),
        alignSelf: 'flex-end',
      }}
      style={[{marginTop: moderateScale(7)}]}>
      <View
        style={{
          flexDirection: 'row',
          width: '93%',
          alignSelf: 'flex-start',
          marginBottom: moderateScale(10),
          marginHorizontal: moderateScale(15),
        }}>
        {billItemsList?.map((e, i) => {
          return (
            <View key={i} style={[]}>
              <TouchableOpacity
                style={[
                  {
                    justifyContent: 'center',
                    alignContent: 'center',
                    alignItems: 'flex-end',
                    alignSelf: 'flex-end',
                    marginRight: moderateScale(5),
                  },
                ]}>
                <View
                  style={{
                    borderRadius: 25,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingRight: moderateScale(10),
                    borderWidth: 1,
                    borderColor: 'rgba(0,0,0,0.1)',
                    paddingTop: Platform.OS === 'ios' ? moderateScale(5) : 0,
                    paddingBottom:
                      Platform.OS === 'ios'
                        ? moderateScale(5)
                        : moderateScale(3),
                    marginLeft: windowWidth * 0.01,
                  }}>
                  {e?.Description == 'OPD' ? (
                    <Ellipse2
                      width={moderateScale(10)}
                      height={moderateScale(10)}
                      style={{marginHorizontal: wp(2)}}
                    />
                  ) : (
                    <Ellipse
                      width={moderateScale(10)}
                      height={moderateScale(10)}
                      style={{marginHorizontal: wp(2)}}
                    />
                  )}

                  <Text
                    style={[
                      styles.textSmall,
                      {
                        color: AppStyles.color.placeholder,
                        verticalAlign: 'middle',
                        textAlign: 'center',
                        marginTop: moderateScale(-2),
                      },
                    ]}>
                    {' '}
                    {e?.serviceName}
                    {/* {e?.Description} */}
                  </Text>
                  <Text
                    style={[
                      styles.textSmall,
                      {
                        color: AppStyles.color.placeholder,
                        marginTop: moderateScale(-2),
                      },
                    ]}>
                    {' '}
                    ({e?.serviceFees?.toLocaleString()})
                    {/* ({e?.Amount?.toLocaleString()}) */}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
};
const Swiping = ({
  data,
  delete1,
  clinicID,
  setRbText,
  setRbTitle,
  setRbFunc,
  setRbIcon,
  refRBSheet,
  sendNext,
  sendNextData,
  extraFunc,
  gameChanger,
}) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {role} = useSelector(state => state.auth);

  const onSendNext = data => {
    if (sendNextData) {
      Alert.alert(
        `Token# ${data.item.token_number} is currently with the doctor please wait for the call.`,
      );
    } else {
      setRbTitle('Send Next');
      setRbText(
        `Are you sure you want to send this patient ${data?.item?.patientName} next from the queue? This action cannot be undone.`,
      );
      setRbIcon('arrow-right-thick');
      // const func = delete1(clinicID, Number(data?.item?.PatientID));
      const func = () => {
        console.log('Function ran in Child component');
        if (role === 'Doctor') {
          sendNext(Number(data?.item?.patientId), () => {
            dispatch(setSendNextData(data?.item));
            refRBSheet.current.close();
          });
        } else {
          sendNext(Number(data?.item?.patientId), () => {
            dispatch(setSendNextData(data?.item));
            console.log('Function ran in pa component');
            extraFunc();
            refRBSheet.current.close();
          });
        }
      };
      setRbFunc(() => func);
      refRBSheet.current.open();
    }
  };

  return gameChanger ? (
    <FlatList
      data={data}
      style={{marginBottom: moderateScale(40)}}
      renderItem={(data, rowMap) => (
        <View style={styless.searchCard}>
          <View
            style={{
              flexDirection: 'row',
            }}>
            <View
              style={{
                width: '65%',
                paddingLeft: AppStyles.globalPads.all,
                paddingTop: AppStyles.globalPads.top,
              }}>
              <Text
                style={[
                  styles.textSmall,
                  {
                    color: AppStyles.color.bluePrimary,
                    fontFamily: AppStyles.fontTypes.bold,
                  },
                ]}>
                Token # {data?.item?.tokenNumber}
              </Text>
              <Text
                style={[
                  styles.t1,
                  {
                    fontFamily: AppStyles.fontTypes.semiBold,
                    paddingLeft: 0,
                  },
                ]}>
                {data?.item?.patientName}
              </Text>
            </View>
            <View
              style={{
                width: '35%',
                paddingTop: AppStyles.globalPads.top,
                paddingRight: AppStyles.globalPads.all,
                alignSelf: 'flex-end',
              }}>
              {/* <View
                    style={{
                      flexDirection: 'row',
                      alignSelf: 'flex-end',
                    }}>
                    <MaterialCommunityIcons
                      name="cash-multiple"
                      size={24}
                      color={AppStyles.color.bluePrimary}
                    />
                    <Text
                      style={[
                        styles.textSmall,
                        {
                          color: AppStyles.color.bluePrimary,
                          paddingLeft: wp(1),
                          fontFamily: AppStyles.fontTypes.bold,
                          justifyContent: 'center',
                        },
                      ]}>
                      {' '}
                      Rs. {data?.item?.NetAmount?.toLocaleString()}
                    </Text>
                  </View> */}
              <Text
                style={[
                  styles.textSmall,
                  {color: AppStyles.color.placeholder, textAlign: 'right'},
                ]}>
                {data?.item?.age},{' '}
                {data?.item?.gender.substring(0, 1).toUpperCase()}
                {data?.item.gender.substring(1, data?.item?.gender?.length)}
              </Text>
            </View>
          </View>

          {/* <AddFees billItemsList={JSON.parse(data?.item?.BillItemsList)} /> */}
        </View>
      )}
    />
  ) : (
    <SwipeListView
      data={data}
      renderItem={(data, rowMap) => (
        <TouchableWithoutFeedback
          onPress={() => {
            onSendNext(data);
          }}>
          <View style={styless.searchCard}>
            <View
              style={{
                flexDirection: 'row',
              }}>
              <View
                style={{
                  width: '60%',

                  paddingLeft: AppStyles.globalPads.all,
                  paddingTop: AppStyles.globalPads.top - moderateScale(10),
                }}>
                <Text
                  style={[
                    styles.textSmall,
                    {
                      color: AppStyles.color.placeholder,
                      fontSize: AppStyles.fontSize.normal,
                    },
                  ]}>
                  Token # {data?.item?.tokenNumber}
                </Text>
                <Text
                  style={[
                    styles.t1,
                    {
                      fontFamily: AppStyles.fontTypes.semiBold,
                      fontSize: AppStyles.fontSize.normal,
                      paddingLeft: 0,
                      marginVertical:
                        Platform.OS === 'ios' ? moderateScale(5) : 0,
                    },
                  ]}>
                  {data?.item?.patientName}
                </Text>
              </View>
              <View
                style={{
                  width: '40%',
                  paddingTop: AppStyles.globalPads.top - moderateScale(10),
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
                        marginVertical:
                          Platform.OS === 'ios' ? moderateScale(5) : 0,
                      },
                    ]}>
                    {' '}
                    Rs. {data?.item?.netAmount?.toLocaleString()}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.textSmall,
                    {
                      color: AppStyles.color.placeholder,
                      textAlign: 'right',
                      fontSize: AppStyles.fontSize.normalSmall,
                    },
                  ]}>
                  {data?.item?.age},{' '}
                  {data?.item?.gender?.substring(0, 1).toUpperCase()}
                  {data?.item.gender?.substring(1, data?.item?.gender?.length)}
                </Text>
              </View>
            </View>

            <AddFees billItemsList={data?.item?.patientOPDDetail} />
          </View>
        </TouchableWithoutFeedback>
      )}
      renderHiddenItem={(data, rowMap) => (
        <View style={styless.rowBack}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('EditPatient', {
                data: data?.item,
                setRbFunc: setRbFunc,
                setRbText: setRbText,
                setRbTitle: setRbTitle,
                refRBSheet: refRBSheet,
              });
            }}
            style={{
              backgroundColor: AppStyles.color.bluePrimary,
              width: windowWidth * 0.3,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <MaterialCommunityIcons
                  name="pencil-outline"
                  size={moderateScale(15)}
                  color={AppStyles.color.white}
                />
                <Text
                  style={[
                    styles.textSmall,
                    {
                      fontFamily: 'NotoSans-Bold',
                      fontSize: AppStyles.fontSize.normalSmall,
                      color: AppStyles.color.white,
                      marginLeft: moderateScale(5),
                    },
                  ]}>
                  Edit
                </Text>
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setRbTitle('Delete Patient');
              setRbText(
                `Are you sure you want to delete the patient ${data?.item?.PatientName} from the queue? This action cannot be undone.`,
              );
              const func = () => delete1(null, Number(data?.item?.patientId));

              setRbFunc(() => func);
              setRbIcon('trash-can-outline');
              refRBSheet.current.open();
            }}
            style={{
              backgroundColor: AppStyles.color.danger,
              // minHeight: windowHeight * 0,
              width: windowWidth * 0.3,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <View
              onPress={() => {
                setRbTitle('Delete Patient');
                setRbText(
                  `Are you sure you want to delete the patient ${data?.item?.PatientName} from the queue? This action cannot be undone.`,
                );
                const func = () =>
                  delete1(clinicID, Number(data?.item?.patientID));
                setRbIcon('trash-can-outline');

                setRbFunc(() => func);
                refRBSheet.current.open();
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <MaterialCommunityIcons
                  name="trash-can-outline"
                  size={moderateScale(15)}
                  color={AppStyles.color.white}
                />
                <Text
                  style={[
                    styles.textSmall,
                    {
                      fontFamily: 'NotoSans-Bold',
                      fontSize: AppStyles.fontSize.normalSmall,
                      color: AppStyles.color.white,
                      marginLeft: moderateScale(5),
                    },
                  ]}>
                  Delete
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      )}
      leftOpenValue={windowWidth * 0.3}
      rightOpenValue={-windowWidth * 0.3}
    />
  );
};

const styless = StyleSheet.create({
  rowFront: {
    alignItems: 'center',
    backgroundColor: '#fff',
    justifyContent: 'center',
    height: 50,
  },
  rowBack: {
    flex: 1,
    minHeight: hp(8),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  searchCard: {
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    borderRightWidth: 0,
    borderLeftWidth: 0,
    backgroundColor: AppStyles.color.white,
  },
});

export default Swiping;
