import {Layout, Text} from '@ui-kitten/components';
import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import FormHalfPicker2 from '../../../components/Datedropdown';
import PdfSheet from './pdfView';
// import {base64,utf8} from 'base-64'
import {useIsFocused} from '@react-navigation/native';
import {moderateScale} from 'react-native-size-matters';
import {useDispatch, useSelector} from 'react-redux';
import {validation} from '../../../api/customtest';
import {setLoader} from '../../../redux/actions';
// var RNFS =require('react-native-fs')

const Statistics = ({navigation}) => {
  const isFocused = useIsFocused();
  const {statistics, pdfReport} = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const api = useApi();
  const [gameChanger, setGameChanger] = useState(false);

  const [startDate, setStartDate] = useState([]);
  const [endDate, setEndDate] = useState([]);
  const [disable, setDisable] = useState(false);
  const [stats, setStats] = useState(statistics);
  const [dateText, setDateText] = useState('');
  const [pdf, setPdf] = useState(pdfReport);
  const [type, setType] = useState();

  useEffect(() => {
    if (isFocused) {
      setGameChanger(false);
    }
  }, [isFocused]);

  useEffect(() => {
    Platform.OS === 'android'
      ? setDisable(false)
      : pdf && gameChanger === true
      ? setDisable(false)
      : setDisable(false);
  }, [gameChanger, pdf]);

  useEffect(() => {
    getDate();
  }, []);

  useEffect(() => {
    PdfDisp({timeRange: 'monthly'});
  }, []);

  const base64Download = async () => {
    // openDirectoryPicker()
    const dataUrl = `data:application/pdf;base64,${pdf}`;
    const {config, fs} = ReactNativeBlobUtil;
    var docsDir;
    // if ( Platform.OS == "android" )
    // {
    //   docsDir = await RNFS.ExternalStorageDirectoryPath //RNFS.DocumentDirectoryPath;
    // } else
    // {
    //   // docsDir = await PDFLib.getDocumentsDirectory();
    // }
    // if(Platform.OS ==='ios'){
    //   const shareOptions={
    //     url:'data:application/pdf;base64'+pdf,
    //     filename:'ali'
    //   }
    //   console.log('Details')
    //   await Share.open(shareOptions)
    // }
    // docsDir = Platform.OS === 'android' ? `file://${ docsDir }` : docsDir;
    // console.log( { docsDir } );
    // const fileDir = fs.dirs.DownloadDir;
    // console.log('heyyy');
    // let dirs = ReactNativeBlobUtil.fs.dirs;
    // var path = fileDir +
    // '/download_' +
    // Math.floor(date.getDate() + date.getSeconds() / 2) +
    // '.pdf';

    // // let base64Str = res.base64()
    // RNFS.writeFile( path, pdf, "base64", )
    //   .then( ( success ) =>
    //   {
    //     Share.open({
    //       subject:'test',
    //       url:path
    //     })
    //     console.log( 'image stored.' );
    //     // this.creatpdffile();
    //   } )
    //   .catch( ( err ) =>
    //   {
    //     console.log( { err } );

    //   } )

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
    // var ali = await requestStoragePermission();

    fs.writeFile(filePath, pdf, 'base64')
      .then(res => {
        // Alert.alert('ss')
        console.log(res, 'jj');
        Platform.OS === 'ios'
          ? ReactNativeBlobUtil.ios.previewDocument(filePath)
          : // ReactNativeBlobUtil.fs.scanFile([
            //   { path: filePath, mime: 'pdf'}
            // ])
            // requestStoragePermission()
            // ReactNativeBlobUtil.android.addCompleteDownload(filePath)
            // Platform.OS === 'android'
            // handleDownload()
            ReactNativeBlobUtil.fetch(dataUrl)
              .then(res => {
                console.log(res);
              })
              .catch(err => {
                console.log(err);
              });
        // ReactNativeBlobUtil;
        // config({
        //     // add this option that makes response data to be stored as a file,
        //     // this is much more performant.
        //     fileCache: true,
        //     // IOSBackgroundTask:{
        //       // },

        //       addAndroidDownloads: {
        //           useDownloadManager: true,
        //           notification: true,
        //           path:filePath,
        //           description: 'file download',
        //         },
        //       })
        // ReactNativeBlobUtil.base6
        // && Alert.alert("image Successfully downloaded!!")
      })
      .catch(err => console.log('err', err));
  };

  const date = new Date();
  const formattedDate = `${date.getFullYear()}-${
    date.getMonth() + 1
  }-${date.getDate()}`;

  const PdfDisp = async ({timeRange}) => {
    dispatch(setLoader(false));
    await api
      .getReports({
        timezone: 'Asia/Karachi',
        timeRange: timeRange,
      })
      .then(res => {
        setPdf(res?.data);

        validation({
          response: res?.data,
          onResCode200: () => {
            setPdf(res?.data);
            setGameChanger(true);
          },
          onResCode401: () => {
            api.sessionTimeOut(res?.data);
          },
        });
      })
      .catch(error => {
        console.log(error.response);
        api.sessionTimeOut(error);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const getDate = () => {
    var date = new Date();
    var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

    // console.log(lastDay, firstDay, 'dateee');
    setStartDate(firstDay);
    setEndDate(lastDay);
    setDateText(
      `${moment(firstDay).format('DD MMM')} | ${moment(date).format('DD MMM')}`,
    );
    getStats({timeRange: 'monthly'});
    // getStats(firstDay, date);
    // PdfDisp({
    //   startDatee: moment(firstDay).format('YYYY-MM-DD'),
    //   endDatee: moment(date).format('YYYY-MM-DD'),
    // });
    PdfDisp({timeRange: 'monthly'});
  };

  const getStats = ({timeRange}) => {
    // console.log('start', end, 'end');
    api
      .getStatistics({
        timeRange: timeRange,
        timezone: 'Asia/Karachi',
        // startDate: moment(start).format('YYYY-MM-DD'),
        // endDate: moment(end).format('YYYY-MM-DD'),
      })
      .then(res => {
        validation({
          response: res?.data,
          onResCode200: () => {
            setStats(res?.data?.body?.statistics);
          },
          onResCode401: () => {
            api.sessionTimeOut();
          },
        });
        console.log(res, 'stats');
      })
      .catch(err => {
        console.log(err, 'err');
        api.sessionTimeOut(err);
      });
  };

  const onSelectItem = item => {
    setType(item?.label);
    let curr = new Date(),
      firstDay,
      lastDay;
    var special = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      date.getDate() + 1,
    );
    console.log(item, 'item');
    if (item?.label == 'Today') {
      // getStats(curr);
      getStats({timeRange: 'today'});
      setDateText('Today');
      // PdfDisp({
      //   startDatee: moment(curr).format('YYYY-MM-DD'),
      //   endDatee: moment(special).format('YYYY-MM-DD'),
      // });
      PdfDisp({timeRange: 'today'});
    } else if (item?.label == 'Weekly') {
      let today = new Date();
      let first = curr.getDate() - curr.getDay(); // First day is the day of the month - the day of the week
      firstDay = new Date(curr.setDate(first)).toUTCString();
      getStats({timeRange: 'weekly'});
      // getStats(firstDay, special);
      setDateText(
        `${moment(firstDay).format('DD MMM')} | ${moment(today).format(
          'DD MMM',
        )}`,
      );
      PdfDisp({timeRange: 'weekly'});
      // PdfDisp({
      //   startDatee: moment(firstDay).format('YYYY-MM-DD'),
      //   endDatee: moment(special).format('YYYY-MM-DD'),
      // });
    } else if (item?.label == 'Monthly') {
      getDate();
    } else {
      let today = new Date();
      curr = new Date().getFullYear();
      firstDay = new Date(curr, 0, 1);
      getStats({timeRange: 'yearly'});
      // getStats(firstDay, special);
      setDateText(
        `${moment(firstDay).format('DD MMM')} | ${moment(today).format(
          'DD MMM',
        )}`,
      );
      // PdfDisp({
      //   startDatee: moment(firstDay).format('YYYY-MM-DD'),
      //   endDatee: moment(special).format('YYYY-MM-DD'),
      // });
      PdfDisp({timeRange: 'yearly'});
    }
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
            height: '80%',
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
  const RenderCard = ({
    border,
    backColor2,
    h,
    amount,
    waivedAmount,
    backColor,
    iconName,
    color,
    percent,
    h1,
    amount1,
    waivedAmount1,
    backColor1,
    iconName1,
    color1,
    percent1,
    waiveFlag,
  }) => {
    return (
      <View
        style={[
          styles.statsCard,
          {borderColor: border, backgroundColor: backColor2},
        ]}>
        <View style={styles.statsHeading}>
          <Text style={[styles.t1, styles.statsText]}>{h}</Text>

          <Text style={[styles.t1, styles.extra]}>{amount}</Text>
          {waiveFlag ? (
            <Text
              style={[
                styles.t1,
                {
                  fontSize: AppStyles.fontSize.normalSmall,
                  color: AppStyles.color.purpleText,
                  marginBottom: moderateScale(15),
                },
              ]}>
              {waivedAmount}
            </Text>
          ) : null}
          {/* <Icon
            iconName={iconName}
            color={color}
            color2={backColor}
            text={percent}
          /> */}
        </View>

        <View style={[styles.verticalLine]} />

        <View style={[styles.statsAmount]}>
          <Text style={[styles.t1, styles.statsH2]}>{h1}</Text>
          <Text style={[styles.t1, styles.extra]}>{amount1}</Text>
          {waiveFlag ? (
            <Text style={[styles.t1, styles.statsWaive]}>{waivedAmount1}</Text>
          ) : null}
          {/* <Icon
            iconName={iconName1}
            color={color1}
            color2={backColor1}
            text={percent1}
          /> */}
        </View>
      </View>
    );
  };
  return (
    <Layout style={{flex: 1}}>
      <ScrollView
        contentContainerStyle={styles.statsScrollView}
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}>
        <View style={styles.statsContainer}>
          {/* <DatePicker
            modal
            minimumDate={minimumDate}
            mode={'date'}
            open={showDate}
            date={date}
            onConfirm={dateTime => {
              setShowDate(false);
              let formatedDate1 = moment(dateTime).format('YYYY-MM-DD');
              let formatedDate = moment(dateTime).format(
                'hh:mm a ddd, DD/MMM/YYYY',
              );

              // let formatedDate = moment(dateTime).format('MMM DD YYYY');
              console.log(formatedDate, 'formattedDate');
              setDateInput(formatedDate1);
              setDateVal(formatedDate);
            }}
            onCancel={() => {
              setShowDate(false);
            }}
          /> */}

          <Text style={[styles.H1, styles.extraStyle]}>Statistics</Text>

          {/* <TouchableOpacity
            style={{
              flexDirection: 'row',
              backgroundColor: AppStyles.color.inputbg,
              paddingHorizontal: 15,
              paddingVertical: 5,
              borderRadius: 25,
              alignItems: 'center',
            }}
            onPress={() => setShowDate(true)}>
            <Text
              style={{
                fontFamily: AppStyles.fontTypes.semiBold,
                color: AppStyles.color.bluePrimary,
              }}>
              Set Date
            </Text>
            <MaterialCommunityIcons
              name={'menu-down'}
              size={25}
              color={AppStyles.color.bluePrimary}
              style={{marginTop: 3}}
            />
          </TouchableOpacity> */}
          <FormHalfPicker2
            width={'100%'}
            required
            label={'Monthly'}
            onSelectItem={onSelectItem}
          />
          {/* <CustomDateRangePicker /> */}
        </View>

        <View style={[styles.datesView]}>
          <View style={styles.dates}>
            <View>
              <Text
                style={[
                  styles.viewReportText,
                  {color: AppStyles.color.placeholder},
                ]}>
                {dateText}
              </Text>
            </View>
          </View>
          <View style={styles.report}>
            <TouchableOpacity
              style={styles.viewReport}
              disabled={disable}
              onPress={() => {
                navigation.navigate('PDFView', {source: pdf});
              }}>
              <MaterialCommunityIcons
                name={'file-document'}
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
                // disabled={disable}
                onPress={() => {
                  base64Download();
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
        {stats?.length ? (
          <>
            <RenderCard
              border={AppStyles.color.lightpurple}
              backColor2={AppStyles.color.inputbg2}
              h={`Cash Flow -                ${
                type == 'Today'
                  ? 'Today'
                  : type == 'Weekly'
                  ? 'This Week'
                  : type == 'Yearly'
                  ? 'This Year'
                  : 'This Month'
              }`}
              amount={'Rs. ' + stats[0]?.cashFlow?.toLocaleString()}
              waivedAmount={
                'Waived - Rs. ' + stats[0]?.waivedAmount?.toLocaleString()
              }
              backColor={AppStyles.color.lightGreen}
              iconName={'arrow-up'}
              color={AppStyles.color.greenOutline}
              percent={'+9.3%'}
              h1={`Cash Flow -               ${
                type == 'Today'
                  ? 'Yesterday'
                  : type == 'Weekly'
                  ? 'Last Week'
                  : type == 'Yearly'
                  ? 'Last Year'
                  : 'Last Month'
              }`}
              amount1={'Rs. ' + stats[1]?.cashFlow?.toLocaleString()}
              waivedAmount1={
                'Waived - Rs. ' + stats[1]?.waivedAmount?.toLocaleString()
              }
              backColor1={AppStyles.color.inputBgDanger}
              iconName1={'arrow-down'}
              color1={AppStyles.color.danger}
              percent1={'-4.2%'}
              waiveFlag={true}
            />

            <RenderCard
              border={AppStyles.color.bluetertiary}
              backColor2={AppStyles.color.bluetertiary1}
              h={`Total Patients -         ${
                type == 'Today'
                  ? 'Today'
                  : type == 'Weekly'
                  ? 'This Week'
                  : type == 'Yearly'
                  ? 'This Year'
                  : 'This Month'
              }`}
              amount={stats[0]?.totalPatients}
              waivedAmount={'Removed - ' + stats[0]?.removedPatients}
              backColor={AppStyles.color.inputBgDanger}
              iconName={'arrow-up'}
              color={AppStyles.color.danger}
              percent={'-9.3%'}
              h1={`Total Patients -         ${
                type == 'Today'
                  ? 'Yesterday'
                  : type == 'Weekly'
                  ? 'Last Week'
                  : type == 'Yearly'
                  ? 'Last Year'
                  : 'Last Month'
              }`}
              amount1={stats[1]?.totalPatients}
              waivedAmount1={'Removed - ' + stats[1]?.removedPatients}
              backColor1={AppStyles.color.bluetertiary}
              iconName1={'star-outline'}
              color1={AppStyles.color.bluePrimary}
              percent1={'4.2%'}
              waiveFlag={true}
            />

            <RenderCard
              border={AppStyles.color.bluePrimary2}
              backColor2={AppStyles.color.bluePrimary3}
              h={`New Patients -          ${
                type == 'Today'
                  ? 'Today'
                  : type == 'Weekly'
                  ? 'This Week'
                  : type == 'Yearly'
                  ? 'This Year'
                  : 'This Month'
              }`}
              amount={stats[0]?.uniquePatients}
              backColor={AppStyles.color.lightGreen}
              iconName={'arrow-up'}
              color={AppStyles.color.greenOutline}
              percent={'+9.3%'}
              h1={`New Patients -         ${
                type == 'Today'
                  ? 'Yesterday'
                  : type == 'Weekly'
                  ? 'Last Week'
                  : type == 'Yearly'
                  ? 'Last Year'
                  : 'Last Month'
              }`}
              amount1={stats[1]?.uniquePatients}
              backColor1={AppStyles.color.inputBgDanger}
              iconName1={'arrow-down'}
              color1={AppStyles.color.danger}
              percent1={'-4.2%'}
              waiveFlag={false}
            />
          </>
        ) : null}
        {/* {BottomSheet()} */}
        {/* 
        <View>
          <LineChart
            data={{
              labels: ['Week1', 'Week2', 'Week3', 'Week4'],
              datasets: [
                {
                  data: [
                    Math.random() * 100,
                    Math.random() * 100,
                    Math.random() * 100,
                    Math.random() * 100,
                    Math.random() * 100,
                    Math.random() * 100,
                  ],
                },
              ],
            }}
            width={wp(90)} // from react-native
            height={220}
            // yAxisLabel="Rs."
            yAxisSuffix="k"
            yAxisInterval={1} // optional, defaults to 1
            withInnerLines={false}
            chartConfig={{
              backgroundColor: '#fff',
              backgroundGradientFrom: '#fff',
              backgroundGradientTo: '#fff',
              // decimalPlaces: 2, // optional, defaults to 2dp
              color: (opacity = 1) => `#2960EC`,
              labelColor: (opacity = 1) => `#6B6F80`,

              style: {
                borderRadius: 16,
                zIndex: -5,
              },
              // propsForDots: {
              //   r: "6",
              //   strokeWidth: "2",
              //   stroke: "#ffa726"
              // }
            }}
            // bezier
            style={
              {
                // marginVertical: 8,
                // borderRadius: 16
              }
            }
          />
        </View> */}
      </ScrollView>
    </Layout>
  );
};
export default Statistics;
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
  pdf: {
    flex: 1,
    width: wp(150),
    height: hp(100),
  },
  searchCard: {
    width: wp(90),
    alignSelf: 'center',
    paddingBottom: 15,
    marginBottom: 15,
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
});

// const Icon = ({iconName, color, color2, text}) => {
//   return (
//     <View
//       style={{
//         flexDirection: 'row',
//         justifyContent: 'center',
//         alignItems: 'flex-start',
//         alignSelf: 'flex-start',
//         marginLeft: 20,
//         marginVertical: 10,
//       }}>
//       <View
//         style={{
//           width: moderateScale(40),
//           height: 40,
//           borderRadius: 40 / 2,
//           backgroundColor: color2,
//           justifyContent: 'center',
//           alignItems: 'center',
//         }}>
//         <MaterialCommunityIcons name={iconName} size={20} color={color} />
//       </View>
//       <Text
//         style={[
//           styles.t1,
//           {color: color, fontFamily: AppStyles.fontTypes.bold},
//         ]}>
//         {text}
//       </Text>
//     </View>
//   );
// };
