import {useIsFocused} from '@react-navigation/native';
import {Layout, Text} from '@ui-kitten/components';
import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import Ellipse from '../../../assets/images/Ellipse.svg';
import Ellipse2 from '../../../assets/images/Ellipse2.svg';
import useEditRequestPatient from '../../../hooks/useEditRequestPatient';
import {setSendNextData} from '../../../redux/actions';

const MoreDetailing = ({navigation, route}) => {
  const dispatch = useDispatch();

  const isFocused = useIsFocused();
  // const doctorClinic = useDoctorClinic();
  const [show, setShow] = useState(true);
  const [pdf, setPdf] = useState();
  const [gameChanger, setGameChanger] = useState(false);
  const [amount, setAmount] = useState('');
  const editRequest = useEditRequestPatient({
    successCallBack: () => {
      console.log('here callback');
      navigation.goBack();
      dispatch(setSendNextData(null));
    },
  });

  useEffect(() => {
    if (isFocused) {
      setGameChanger(false);
    }
  }, [isFocused]);

  const PdfDisp = async ({timeRange}) => {
    await api
      .getReports({
        timezone: 'Asia/Karachi',
        timeRange: timeRange,
      })
      .then(res => {
        console.log(JSON.stringify(res.data), 'pdf');
        setPdf(res.data.body);
        setGameChanger(true);
      })
      .catch(error => {
        console.log(error.response);
        api.sessionTimeOut(error);
      });
  };

  const base64Download = async () => {
    const dataUrl = `data:application/pdf;base64,${pdf}`;
    const {config, fs} = ReactNativeBlobUtil;
    var docsDir;
    let date = new Date();

    const dirPath =
      Platform.OS == 'ios'
        ? `${fs.dirs.DocumentDir}`
        : `${fs.dirs.DownloadDir}`;
    const filePath =
      dirPath +
      '/' +
      Math.floor(date.getTime() + date.getSeconds() / 2) +
      '.pdf';

    fs.writeFile(filePath, pdf, 'base64')
      .then(res => {
        Platform.OS === 'ios'
          ? ReactNativeBlobUtil.ios.previewDocument(filePath)
          : ReactNativeBlobUtil.fetch(dataUrl)
              .then(res => {
                console.log(res);
              })
              .catch(err => {
                console.log(err);
              });
      })
      .catch(err => console.log('err', err));
  };

  const Total = ({
    title,
    iconName,
    mFlag,
    func,
    sub = true,
    waived = true,
    funcText,
  }) => {
    return (
      <View
        style={[
          styless.addCards,
          {flexDirection: 'column'},
          mFlag ? {marginBottom: 0} : null,
        ]}>
        {sub ? (
          <View style={[{width: '100%', flexDirection: 'row'}]}>
            <View style={[{width: '50%'}]}>
              <Text
                style={[
                  styles.textSmall,
                  {
                    color: AppStyles.color.placeholder,
                    fontFamily: AppStyles.fontTypes.semiBold,
                    fontSize: AppStyles.fontSize.normalSmall,
                  },
                ]}>
                Subtotal
              </Text>
            </View>
            <View style={[{width: '50%'}]}>
              <Text
                style={[
                  styles.textSmall,
                  {
                    color: AppStyles.color.placeholder,
                    fontSize: AppStyles.fontSize.normalSmall,
                    textAlign: 'right',
                  },
                ]}>
                Rs. {Number(route?.params?.data?.netAmount).toLocaleString()}
              </Text>
            </View>
          </View>
        ) : null}
        {waived ? (
          <View
            style={[
              {
                width: '100%',
                flexDirection: 'row',
                marginTop: Platform.OS === 'ios' ? moderateScale(5) : null,
              },
            ]}>
            <View style={[{width: '50%'}]}>
              <Text
                style={[
                  styles.textSmall,
                  {
                    fontSize: AppStyles.fontSize.normalSmall,
                    color: AppStyles.color.placeholder,
                    fontFamily: AppStyles.fontTypes.semiBold,
                  },
                ]}>
                Waived Amount
              </Text>
            </View>
            <View style={[{width: '50%'}]}>
              <Text
                style={[
                  styles.textSmall,
                  {
                    color: AppStyles.color.placeholder,
                    textAlign: 'right',
                    fontSize: AppStyles.fontSize.normalSmall,
                  },
                ]}>
                <Text
                  style={[
                    styles.textSmall,
                    {
                      color: AppStyles.color.placeholder,
                      fontFamily: AppStyles.fontTypes.bold,
                      textAlign: 'right',
                      fontSize: AppStyles.fontSize.normal,
                    },
                  ]}>
                  -{' '}
                </Text>
                Rs. {Number(route?.params?.data.waivedAmount).toLocaleString()}
              </Text>
            </View>
          </View>
        ) : null}
        <View
          style={[
            {
              width: '100%',
              flexDirection: 'row',
              marginTop:
                Platform.OS === 'ios' ? moderateScale(15) : moderateScale(10),
            },
          ]}>
          <View style={[{width: '50%'}]}>
            <Text
              style={[
                styles.textSmall,
                {
                  color: AppStyles.color.textColor,
                  fontFamily: AppStyles.fontTypes.semiBold,
                  fontSize: AppStyles.fontSize.normal,
                },
              ]}>
              Grand Total
            </Text>
          </View>
          <View style={[{width: '50%'}]}>
            <Text
              style={[
                styles.textSmall,
                {
                  color: AppStyles.color.textColor,
                  textAlign: 'right',
                  fontFamily: AppStyles.fontTypes.semiBold,
                  fontSize: AppStyles.fontSize.normal,
                },
              ]}>
              Rs.{' '}
              {Number(
                route?.params?.data?.netAmount -
                  route?.params?.data.waivedAmount,
              ).toLocaleString()}
              {/* {(
                route?.params?.data?.NetAmount +
                Number(editRequest.form.values.additionalCharges) -
                Number(amount)
              ).toLocaleString()} */}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const Invioce = () => {
    return (
      <View
        style={[
          styless.addCards,
          {
            padding: moderateScale(0),
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginVertical: 0,
          },
        ]}>
        <Text style={[styles.H2, {fontSize: AppStyles.fontSize.HSmall}]}>
          Invoice
        </Text>
        <View style={styles.report}>
          <TouchableOpacity
            style={styles.viewReport}
            disabled={
              Platform.OS === 'android'
                ? false
                : pdf && gameChanger === true
                ? false
                : true
            }
            onPress={() => {
              if (pdf && gameChanger === true) {
                navigation.navigate('InvoiceView', {source: pdf});
              }
              if (Platform.OS === 'android') {
                console.log(pdf, 'd');
                navigation.navigate('InvoiceView', {source: pdf});
              }
            }}>
            <FontAwesome5
              name={'file-invoice'}
              color={AppStyles.color.bluePrimary}
              size={moderateScale(18)}
            />
            <Text style={styles.viewReportText}>
              View {Platform.OS === 'android' ? 'Report' : null}
            </Text>
          </TouchableOpacity>
          {Platform.OS === 'ios' ? (
            <TouchableOpacity
              style={styles.viewReport}
              disabled={pdf && gameChanger === true ? false : true}
              onPress={() => {
                if (pdf && gameChanger === true) {
                  base64Download();
                }
              }}>
              <MaterialCommunityIcons
                name={'download'}
                color={AppStyles.color.bluePrimary}
                size={moderateScale(18)}
              />
              <Text style={styles.viewReportText}>Download</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    );
  };

  const AddFees = ({billItemsList}) => {
    let array;

    if (billItemsList?.length > 1) {
      array = [billItemsList];
    } else {
      array = [billItemsList[0]];
    }

    return (
      <View
        style={{
          flexDirection: 'row',
          alignSelf: 'flex-start',
          justifyContent: 'flex-start',
          marginLeft: wp(3),
          marginTop: hp(1),
          flexWrap: 'wrap',
        }}>
        {array?.map((e, i) => {
          return (
            <View>
              <TouchableOpacity
                style={[{justifyContent: 'center', alignContent: 'center'}]}>
                <View
                  style={{
                    borderRadius: 25,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingRight: moderateScale(10),
                    borderWidth: 1,
                    borderColor: 'rgba(0,0,0,0.1)',
                    paddingTop: Platform.OS === 'ios' ? moderateScale(3) : 0,
                    paddingBottom:
                      Platform.OS === 'ios'
                        ? moderateScale(5)
                        : moderateScale(3),
                    marginLeft: windowWidth * 0.01,
                  }}>
                  {e?.serviceName == 'OPD' ? (
                    <Ellipse2
                      width={moderateScale(12)}
                      height={moderateScale(12)}
                      style={{
                        marginRight: windowWidth * 0.02,
                        marginLeft: windowWidth * 0.025,
                        marginTop: moderateScale(1),
                      }}
                    />
                  ) : (
                    <Ellipse
                      width={moderateScale(12)}
                      height={moderateScale(12)}
                      style={{
                        marginRight: windowWidth * 0.02,
                        marginLeft: windowWidth * 0.025,
                        marginTop: moderateScale(1),
                      }}
                    />
                  )}
                  <Text
                    style={[
                      styles.textSmall,
                      {
                        color: AppStyles.color.placeholder,
                        verticalAlign: 'middle',
                        textAlign: 'center',
                      },
                    ]}>
                    {' '}
                    {e?.serviceName}
                  </Text>
                  <Text
                    style={[
                      styles.textSmall,
                      {color: AppStyles.color.placeholder},
                    ]}>
                    {' '}
                    ({Number(e?.serviceFees)?.toLocaleString()})
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          );
        })}

        {show
          ? billItemsList
              ?.filter((e, i) => i > 1)
              ?.map(e => {
                return (
                  <View>
                    <TouchableOpacity
                      style={[
                        {
                          justifyContent: 'center',
                          alignContent: 'center',
                          marginTop: 5,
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
                          paddingTop:
                            Platform.OS === 'ios' ? moderateScale(5) : 0,
                          paddingBottom:
                            Platform.OS === 'ios'
                              ? moderateScale(5)
                              : moderateScale(3),
                          marginLeft: windowWidth * 0.01,
                        }}>
                        {e?.serviceName == 'OPD' ? (
                          <Ellipse2
                            width={moderateScale(12)}
                            height={moderateScale(12)}
                            style={{
                              marginRight: windowWidth * 0.02,
                              marginLeft: windowWidth * 0.025,
                              marginTop: moderateScale(4),
                            }}
                          />
                        ) : (
                          <Ellipse
                            width={moderateScale(12)}
                            height={moderateScale(12)}
                            style={{
                              marginRight: windowWidth * 0.02,
                              marginLeft: windowWidth * 0.025,
                              marginTop: moderateScale(4),
                            }}
                          />
                        )}
                        <Text
                          style={[
                            styles.textSmall,
                            {
                              color: AppStyles.color.placeholder,
                              verticalAlign: 'middle',
                              textAlign: 'center',
                            },
                          ]}>
                          {' '}
                          {e?.serviceName}
                        </Text>
                        <Text
                          style={[
                            styles.textSmall,
                            {color: AppStyles.color.placeholder},
                          ]}>
                          {' '}
                          ({Number(e?.serviceFees)?.toLocaleString()})
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                );
              })
          : null}
      </View>
    );
  };

  const FeeCharged = ({list}) => {
    return (
      <View
        style={[
          styless.feeCard,
          {
            minHeight: 0,
            marginBottom: 0,
            paddingVertical: moderateScale(10),
            paddingBottom: moderateScale(20),
          },
        ]}>
        <Text style={[styles.H2, {fontSize: AppStyles.fontSize.HSmall}]}>
          Fee Charged
        </Text>
        <AddFees billItemsList={route?.params?.data?.patientOPDDetail} />
      </View>
    );
  };

  const RenderCard3 = ({
    patientName,
    totalAmount,
    mobileNo,
    age,
    gender,
    visitNo,
    lastVisit,
    daysAgo,
  }) => {
    return (
      <Layout>
        <View style={[styless.summaryCard]}>
          <View
            style={[
              {
                width: '55%',
                marginTop: moderateScale(10),
              },
            ]}>
            <Text style={[styles.H2]}>{patientName}</Text>
            <Text
              style={[
                styles.H2,
                {
                  marginTop: moderateScale(25),
                  fontSize: AppStyles.fontSize.normal,
                },
              ]}>
              0{mobileNo.toString().substring(3, 6)}{' '}
              {mobileNo.toString().substring(6, 9)}{' '}
              {mobileNo.toString().substring(9, 13)}
            </Text>
            <Text
              style={[
                styles.textSmall,
                {
                  color: AppStyles.color.placeholder,
                  marginLeft: AppStyles.globalPads.onlyLeft,
                  fontSize: AppStyles.fontSize.normalSmall,
                  marginTop: Platform.OS === 'ios' ? moderateScale(5) : null,
                },
              ]}>
              {moment(lastVisit).format('MMM DD YYYY hh:mm a')}
            </Text>
          </View>
          <View
            style={[
              {
                width: '37%',
                marginTop: moderateScale(10),
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                marginLeft: moderateScale(10),
              },
            ]}>
            <View
              style={[
                {
                  flexDirection: 'column',
                },
              ]}>
              <View
                style={[
                  {
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    alignSelf: 'center',
                  },
                ]}>
                <MaterialCommunityIcons
                  name="cash-multiple"
                  size={moderateScale(20)}
                  color={AppStyles.color.bluePrimary}
                />
                <Text
                  style={[
                    styles.H2Blue,
                    {fontSize: AppStyles.fontSize.normal},
                  ]}>
                  {' '}
                  Rs. {Number(totalAmount).toLocaleString()}
                </Text>
              </View>
              <Text
                style={[
                  styles.textSmall,
                  {
                    color: AppStyles.color.placeholder,
                    alignSelf: 'flex-end',
                    fontSize: AppStyles.fontSize.normalSmall,
                    marginTop: Platform.OS === 'ios' ? moderateScale(5) : null,
                  },
                ]}>
                {age} ,{' '}
                {gender?.substring(0, 1).toUpperCase() +
                  gender?.substring(1, gender?.length)}
              </Text>
            </View>
            <View
              style={[
                {
                  justifyContent: 'center',
                  alignItems: 'flex-end',
                },
              ]}>
              <Text
                style={[
                  styles.H2,
                  {paddingLeft: 0, fontSize: AppStyles.fontSize.normal},
                ]}>
                Visit # {visitNo}
              </Text>

              <Text
                style={[
                  styles.textSmall,
                  {
                    alignItems: 'flex-end',
                    color: AppStyles.color.placeholder,
                    fontSize: AppStyles.fontSize.normalSmall,
                    marginTop: Platform.OS === 'ios' ? moderateScale(5) : null,
                  },
                ]}>
                {/* {moment(daysAgo).fromNow()} */}
                {daysAgo === 0
                  ? 'Today'
                  : daysAgo === 1
                  ? 'Yesterday'
                  : `${daysAgo} Days Ago`}
              </Text>
            </View>
          </View>
        </View>
      </Layout>
    );
  };

  return (
    <Layout style={[{flex: 1}]}>
      <ScrollView contentContainerStyle={{paddingBottom: moderateScale(30)}}>
        <View style={[{marginTop: moderateScale(10)}]}>
          {/* <RenderCard3
            view={view}
            setView={setView}
            data={route?.params?.more}
          /> */}
          <RenderCard3
            age={route?.params?.more?.age}
            patientName={route?.params?.more?.patientName}
            mobileNo={route?.params?.no}
            totalAmount={route?.params?.data?.netAmount}
            lastVisit={route?.params?.data?.visitDate}
            daysAgo={route?.params?.data?.daysAgo}
            gender={route?.params?.more?.gender}
            visitNo={route?.params?.data?.visitNumber}
          />
        </View>

        <FeeCharged list={route?.params?.data?.patientOPDDetail} />

        <Total />

        {/* <Invioce /> */}
      </ScrollView>
    </Layout>
  );
};

export default MoreDetailing;

const styless = StyleSheet.create({
  feeCard: {
    minHeight: hp(20),
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    borderRadius: AppStyles.borderRadius.main,
    margin: AppStyles.globalPads.all,
    marginTop: moderateScale(5),
  },
  addCards: {
    minHeight: hp(7),
    margin: AppStyles.globalPads.all,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    alignItems: 'center',
    padding: 12,
  },
  input: {
    width: '90%',
    marginVertical: hp(2),
  },
  dateInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    borderRadius: 8,
    paddingVertical: hp(1.5),
  },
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
    marginVertical: 15,
  },
  searchCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(20),
    alignSelf: 'center',
    paddingBottom: 20,
  },
  summaryCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    paddingBottom: moderateScale(15),
    marginVertical: moderateScale(20),
    alignSelf: 'center',
    flexDirection: 'row',
  },
});
