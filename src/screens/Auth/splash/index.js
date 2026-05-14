// import React from 'react';
// import {View, Image} from 'react-native';
// import styles from '../../../GlobalStyles';
// import {windowHeight, windowWidth} from '../../../utils/Dimensions';
// import {moderateScale} from 'react-native-size-matters';

import React, {useEffect} from 'react';
import {useAsyncStorage} from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {AppStyles} from '../../../AppStyles';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import appointmentSchedule from '../../../assets/images/AppointmentSchedule.png';
import invoice from '../../../assets/images/Invoice.png';
import clinicStats from '../../../assets/images/ClinicStats.png';

// const Splash = () => {
//   return (
//     <View
//       style={{
//         backgroundColor: '#2960EC',
//         flex: 1,
//         alignItems: 'center',
//         justifyContent: 'center',
//         width: windowWidth,
//         height: windowHeight,
//       }}>
//       <View
//         style={{
//           width: windowWidth - moderateScale(200),
//           height: moderateScale(144, 0.1),
//         }}>
//         <Image
//           style={styles.splashCon}
//           resizeMode="contain"
//           source={require('../../../assets/images/bootsplash_logo.png')}
//         />
//       </View>
//     </View>
//   );
// };

// export default Splash;

import Feather from 'react-native-vector-icons/Feather';

const Splash = () => {
  const navigation = useNavigation();

  // const onboardedStorage = useAsyncStorage('onboarded');

  const [page, setPage] = useState(0);

  const handleNext = () => setPage(page => page + 1);
  const handleDone = async () => {
    // onboardedStorage.setItem('yes').finally(() => {
    //   navigation.navigate('login');
    // });
    navigation.navigate('Login');
  };

  const pageCount = 3;

  return (
    <View
      style={[
        style.mainView,
        {
          backgroundColor:
            page === 0 ? '#8FAEFC' : page === 1 ? '#82E6B6' : '#84D6E8',
        },
      ]}>
      <View style={style.progressBarWrapper}>
        {new Array(pageCount).fill(0).map((...[, idx]) => (
          <TouchableOpacity
            key={idx}
            onPress={() => setPage(idx)}
            style={[
              style.progressBar,
              {
                backgroundColor:
                  idx == page
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.lightblue,
              },
            ]}
          />
        ))}
      </View>
      <View style={style.ImageWrapper}>
        {page === 0 ? (
          <Image
            source={require('../../../assets/images/AppointmentSchedule.png')}
            style={style.image}
          />
        ) : page === 1 ? (
          <Image
            source={require('../../../assets/images/Invoice.png')}
            style={style.image}
          />
        ) : (
          <Image
            source={require('../../../assets/images/ClinicStats.png')}
            style={style.image}
          />
        )}
      </View>
      <View style={style.lastView}>
        {page === 0 ? (
          <>
            <Text style={style.firstText}>Appontment Schedule</Text>
            <Text style={style.secondText}>
              Take the first step on your journey to better mental health. Get
              Started today! Get Started today!
            </Text>
          </>
        ) : page === 1 ? (
          <>
            <Text style={style.firstText}>Invoice</Text>
            <Text style={style.secondText}>
              Take the first step on your journey to better mental health. Get
              Started today! Get Started today!
            </Text>
          </>
        ) : (
          <>
            <Text style={style.firstText}>Clinic Stats</Text>
            <Text style={style.secondText}>
              Take the first step on your journey to better mental health. Get
              Started today! Get Started today!
            </Text>
          </>
        )}

        <View style={style.skipview}>
          <Text style={style.skipText} onPress={handleDone}>
            Skip
          </Text>
          <Feather
            name={'chevron-right'}
            size={moderateScale(15)}
            color={AppStyles.color.bluePrimary}
            style={style.iconStyle}
            onPress={page === pageCount - 1 ? handleDone : handleNext}
          />
        </View>
      </View>
    </View>
  );
};

export default Splash;

const style = StyleSheet.create({
  progressBarWrapper: {
    margin: moderateScale(25),
    flexDirection: 'row',
  },
  progressBar: {
    marginRight: moderateScale(5),
    width: moderateScale(100),
    height: moderateScale(5),
    borderRadius: moderateScale(5),
  },
  mainView: {
    flex: 1,
  },
  ImageWrapper: {
    justifyContent: 'center',
    marginTop: scale(10),
    marginBottom: scale(-50),
  },
  image: {
    height: '60%',
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  lastView: {
    backgroundColor: 'white',
    marginHorizontal: scale(10),
    // marginVertical: verticalScale(-20),
    borderRadius: moderateScale(20),
    paddingVertical: verticalScale(10),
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
  },
  skipText: {
    color: '#6B6F80',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  iconStyle: {
    backgroundColor: AppStyles.color.bluePrimary3,
    padding: moderateScale(10),
    borderRadius: moderateScale(100),
  },
});
