import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Swiper from 'react-native-swiper';
import Feather from 'react-native-vector-icons/Feather';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {useDispatch} from 'react-redux';
import {setIntroductory} from '../../redux/actions';
import {AppStyles} from '../../AppStyles';
import appointmentstarter from '../../assets/images/appointment-schedule.png';
import Invoice from '../../assets/images/invoice.png';
import clinic from '../../assets/images/clinic.png';
import firstImg from '../../assets/images/first.png';
import second from '../../assets/images/second.png';
import third from '../../assets/images/third.png';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getStartedArray = [
  {
    progress: firstImg,
    image: appointmentstarter,
    title: 'Appointment Schedule',
    text: 'Efficiently manage patient queues with streamlined workflow automation.',
    color: '#8FAEFC',
  },
  {
    progress: second,
    image: Invoice,
    title: 'Invoice',
    text: 'Generate invoices seamlessly for accurate billing and financial management.',
    color: '#82E6B6',
  },
  {
    progress: third,
    image: clinic,
    title: 'Clinic Stats',
    text: 'Gain insights into clinic performance with comprehensive statistical analysis tools.',
    color: '#84D6E8',
  },
];

const ScheduleAppointment = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [index, setIndex] = useState(0);
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      if (index < getStartedArray.length - 1) {
        setIndex(index + 1);
      } else {
        clearInterval(interval);
      }
    }, 5000); // Automatically move to the next page after 5 seconds

    return () => clearInterval(interval);
  }, [index]);

  useEffect(() => {
    // Restart the animation on index change
    progressAnim.setValue(0); // Reset progress
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 5000, // Duration matches the interval time
      useNativeDriver: false,
    }).start();
  }, [index]);

  const handleSkip = async () => {
    dispatch(setIntroductory(false));
    await AsyncStorage.setItem('exist', 'true');
    navigation.navigate('Login');
  };

  const Page = ({data}) => {
    const progressWidth = progressAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0%', '100%'],
    });

    return (
      <View style={[styles.mainView, {backgroundColor: data.color}]}>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          {getStartedArray.map((_, idx) => (
            <View key={idx} style={styles.progressBarBackground}>
              {index === idx && (
                <Animated.View
                  style={[styles.progressBarFill, {width: progressWidth}]} // Animated for active screen
                />
              )}
              {index > idx && (
                <View style={styles.completedBarFill} /> // Static blue for completed screens
              )}
            </View>
          ))}
        </View>

        {/* Content */}
        {/* <Image source={data.progress} style={styles.progressImage} /> */}
        <View style={styles.imageContainer}>
          <Image source={data.image} style={styles.pageImage} />
        </View>
        <View style={styles.lastView}>
          <Text style={styles.firstText}>{data.title}</Text>
          <Text style={styles.secondText}>{data.text}</Text>
          <View style={styles.skipview}>
            <Text style={styles.skipText} onPress={handleSkip}>
              Skip
            </Text>
            <TouchableOpacity
              style={styles.iconStyle}
              onPress={() => {
                if (index === getStartedArray.length - 1) {
                  handleSkip();
                } else {
                  setIndex(index + 1);
                }
              }}>
              <Feather
                name="chevron-right"
                size={moderateScale(20)}
                color={AppStyles.color.bluePrimary}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <>
      <StatusBar
        backgroundColor={getStartedArray[index]?.color}
        barStyle="light-content"
      />
      <Swiper
        index={index}
        onIndexChanged={setIndex}
        loop={false}
        showsPagination={false}>
        {getStartedArray.map((item, idx) => (
          <Page key={idx} data={item} />
        ))}
      </Swiper>
    </>
  );
};

export default ScheduleAppointment;

const styles = StyleSheet.create({
  mainView: {
    height: Dimensions.get('screen').height,
    paddingVertical: moderateScale(15),
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: moderateScale(10),
    width: '80%',
    alignSelf: 'center',
  },
  completedBarFill: {
    height: '100%',
    backgroundColor: AppStyles.color.bluePrimary, // Same blue as the animated bar
    width: '100%', // Fully filled
  },
  progressBarBackground: {
    height: moderateScale(5),
    flex: 1,
    backgroundColor: AppStyles.color.white,
    marginHorizontal: 2,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: AppStyles.color.bluePrimary, // Blue color
  },
  progressImage: {
    width: '80%',
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: moderateScale(20),
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: Dimensions.get('screen').width,
    height: Dimensions.get('screen').height / 2.4,
    marginTop: moderateScale(30),
    marginBottom: moderateScale(20),
  },
  pageImage: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  lastView: {
    backgroundColor: 'white',
    marginHorizontal: moderateScale(15),
    paddingVertical: moderateScale(20),
    marginBottom: moderateScale(20),
    borderRadius: moderateScale(30),
    paddingHorizontal: scale(20),
  },
  firstText: {
    color: '#3E414C',
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.content,
    textAlign: 'center',
  },
  secondText: {
    textAlign: 'center',
    color: '#3E414C',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    marginVertical: verticalScale(10),
  },
  skipview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: verticalScale(20),
    marginBottom: verticalScale(5),
    marginHorizontal: moderateScale(5),
  },
  skipText: {
    color: '#6B6F80',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  iconStyle: {
    backgroundColor: AppStyles.color.bluePrimary3,
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(30),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

// import {
//   Dimensions,
//   Image,
//   Platform,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import {useNavigation} from '@react-navigation/native';
// import React, {useRef, useState} from 'react';
// import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
// import Swiper from 'react-native-swiper';
// import Feather from 'react-native-vector-icons/Feather';
// import {useDispatch, useSelector} from 'react-redux';
// import {AppStyles} from '../../AppStyles';
// import Invoice from '../../assets/images/invoice.png';
// import appointmentstarter from '../../assets/images/appointment-schedule.png';
// import clinic from '../../assets/images/clinic.png';
// import firstImg from '../../assets/images/first.png';
// import second from '../../assets/images/second.png';
// import third from '../../assets/images/third.png';
// import Vector from '../../assets/images/Vector.svg';
// import {setIntroductory} from '../../redux/actions';

// const getStartedArray = [
//   {
//     progress: firstImg,
//     image: appointmentstarter,
//     title: 'Appointment Schedule',
//     text: 'Efficiently manage patient queues with streamlined workflow automation.',
//     color: '#8FAEFC',
//   },
//   {
//     progress: second,
//     image: Invoice,
//     title: 'Invoice',
//     text: 'Generate invoices seamlessly for accurate billing and financial management.',
//     color: '#82E6B6',
//   },
//   {
//     progress: third,
//     image: clinic,
//     title: 'Clinic Stats',
//     text: 'Gain insights into clinic performance with comprehensive statistical analysis tools.',
//     color: '#84D6E8',
//   },
// ];

// const ScheduleAppointment = () => {
//   const navigation = useNavigation();
//   const [index, setIndex] = useState(0);
//   const widthWindow = Dimensions.get('screen').width;
//   const heightWindow = Dimensions.get('screen').height;
//   const dispatch = useDispatch();
//   const updateIndex = newIndex => {
//     console.log(newIndex, getStartedArray[newIndex]?.color);
//     setIndex(newIndex);
//     StatusBar.setBackgroundColor(getStartedArray[newIndex]?.color);
//   };

//   const handleButtonPress = () => {
//     if (index < 2) {
//       setIndex(index + 1);
//     } else {
//       navigation.navigate('Login');
//     }
//   };

//   const Page = ({data}) => {
//     return (
//       <View style={[styles.mainView, {backgroundColor: data?.color}]}>
//         <View>
//           <Image
//             source={data?.progress}
//             style={{
//               width: '80%',
//               resizeMode: 'contain',
//               alignSelf: 'center',
//               marginTop: moderateScale(20),
//             }}
//           />
//         </View>

//         <View
//           style={{
//             justifyContent: 'center',
//             alignItems: 'center',
//             alignSelf: 'center',
//             width: widthWindow,
//             height: heightWindow / 2.4,
//             marginTop: moderateScale(30),
//             marginBottom: moderateScale(20),
//           }}>
//           <Image
//             source={data?.image}
//             style={{
//               height: '100%',
//               width: '100%',
//               resizeMode: 'contain',
//               alignSelf: 'center',
//               marginTop: verticalScale(10),
//               // backgroundColor:'red'
//             }}
//           />
//         </View>

//         <View style={styles.lastView}>
//           <Text style={styles.firstText}>{data?.title}</Text>
//           <Text style={styles.secondText}>{data?.text}</Text>

//           <View style={styles.skipview}>
//             <Text
//               style={styles.skipText}
//               onPress={() => {
//                 dispatch(setIntroductory(false));
//                 navigation.navigate('Login');
//               }}>
//               Skip
//             </Text>

//             <TouchableOpacity
//               style={styles.iconStyle}
//               onPress={handleButtonPress}>
//               <Feather
//                 name={'chevron-right'}
//                 size={moderateScale(20)}
//                 color={AppStyles.color.bluePrimary}
//               />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     );
//   };
//   return (
//     <>
// <StatusBar
//   backgroundColor={getStartedArray[index]?.color}
//   barStyle="light-content"
// />
//       <Swiper
//         index={index}
//         onIndexChanged={updateIndex}
//         loop={false}
//         dotColor={
//           Platform.OS === 'ios'
//             ? getStartedArray[index]?.color
//             : AppStyles.color.white
//         }
//         activeDotColor={
//           Platform.OS === 'ios'
//             ? getStartedArray[index]?.color
//             : AppStyles.color.white
//         }
//         dotStyle={{
//           backgroundColor:
//             Platform.OS === 'ios'
//               ? getStartedArray[index]?.color
//               : AppStyles.color.white,
//         }}
//         showsButtons={false}>
//         <Page data={getStartedArray[0]} />
//         <Page data={getStartedArray[1]} />
//         <Page data={getStartedArray[2]} />
//       </Swiper>
//     </>
//   );
// };

// export default ScheduleAppointment;

// const styles = StyleSheet.create({
//   mainView: {
//     height: Dimensions.get('screen').height,
//     paddingVertical: moderateScale(15),
//   },
//   lastView: {
//     backgroundColor: 'white',
//     marginHorizontal: moderateScale(15),
//     paddingVertical: moderateScale(20),
//     marginBottom: moderateScale(20),
//     borderRadius: moderateScale(30),
//     paddingHorizontal: scale(20),
//   },
//   firstText: {
//     color: '#3E414C',
//     fontFamily: AppStyles.fontTypes.bold,
//     fontSize: AppStyles.fontSize.content,
//     textAlign: 'center',
//   },
//   secondText: {
//     textAlign: 'center',
//     color: '#3E414C',
//     fontFamily: AppStyles.fontTypes.semiBold,
//     fontSize: AppStyles.fontSize.normal,
//     marginVertical: verticalScale(10),
//   },

//   skipview: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginTop: verticalScale(20),
//     marginBottom: verticalScale(5),
//     marginHorizontal: moderateScale(5),
//   },

//   skipText: {
//     color: '#6B6F80',
//     fontFamily: AppStyles.fontTypes.semiBold,
//     fontSize: AppStyles.fontSize.normal,
//   },
//   iconStyle: {
//     backgroundColor: AppStyles.color.bluePrimary3,
//     width: moderateScale(40),
//     height: moderateScale(40),
//     borderRadius: moderateScale(30),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });
