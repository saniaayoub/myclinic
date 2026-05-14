import {Image, StyleSheet, Text, View, useWindowDimensions} from 'react-native';
import React, {useEffect, useState} from 'react';
import Animated, {
  SharedValue,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {DataType} from '../data/data';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {AppStyles} from '../AppStyles';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {number} from 'yup';
import AppointmentCard from './CommonCard/AppointmentCard';
import moment from 'moment';

type Props = {
  newData: DataType[];
  setNewData: React.Dispatch<React.SetStateAction<DataType[]>>;
  maxVisibleItems: number;
  item: DataType;
  index: number;
  dataLength: number;
  animatedValue: SharedValue<number>;
  currentIndex: number;
  setCurrentIndex: React.Dispatch<React.SetStateAction<number>>;
  onReschedule: void;
  onCancel: void;
  onContact: void;
  onAddToQueue: void;
};

const Card = ({
  newData,
  setNewData,
  maxVisibleItems,
  item,
  index,
  dataLength,
  animatedValue,
  currentIndex,
  setCurrentIndex,
  onReschedule,
  onCancel,
  onContact,
  onAddToQueue,
}: Props) => {
  const {width} = useWindowDimensions();
  const translateX = useSharedValue(0);
  const direction = useSharedValue(0);
  const [selected, setSelected] = useState(null);

  const pan = Gesture.Pan()
    .onUpdate(e => {
      // e.translationX is the distance of the swipe
      // e.translationX is positive if the swipe is to the right
      // isSwipeRight is true if the swipe is to the right
      const isSwipeRight = e.translationX > 0;

      // direction 1 is right, -1 is left
      // direction.value = isSwipeRight ? 1 : -1;

      // If the current index is the same as the index of the card
      if (currentIndex === index) {
        translateX.value = e.translationX;
        animatedValue.value = interpolate(
          Math.abs(e.translationX),
          [0, width],
          [index, index + 1],
        );
      }
    })
    .onEnd(e => {
      if (currentIndex === index) {
        // If the swipe distance is greater than 150 or the swipe velocity is greater than 1000
        // move the card to the back of the deck
        if (Math.abs(e.translationX) > 150 || Math.abs(e.velocityX) > 1000) {
          translateX.value = withTiming(width * direction.value, {}, () => {
            const newDataArray = [...newData];
            const movedCard = newDataArray.splice(currentIndex, 1);
            newDataArray.push(...movedCard);
            console.log(`Moved card to back of deck: ${movedCard}`);
            console.log(`New data array: ${newDataArray}`);
            console.log(`Current index: ${currentIndex}`);
            runOnJS(setNewData)(newDataArray);
            runOnJS(setCurrentIndex)(currentIndex - 1);
          });
          animatedValue.value = withTiming(currentIndex - 1);
        } else {
          translateX.value = withTiming(0, {duration: 500});
          animatedValue.value = withTiming(currentIndex, {duration: 500});
        }
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    const currentItem = index === currentIndex;

    const translateY = interpolate(
      animatedValue.value,
      [index - 1, index],
      [30, 0],
    );

    const scale = interpolate(
      animatedValue.value,
      [index - 1, index],
      [0.9, 1],
    );

    const rotateZ = interpolate(
      Math.abs(translateX.value),
      [0, width],
      [0, 20],
    );

    const opacity = interpolate(
      animatedValue.value + maxVisibleItems,
      [index, index + 1],
      [0, 1],
    );

    return {
      transform: [
        {translateY: currentItem ? 0 : translateY},
        {scale: currentItem ? 1 : scale},
        {translateX: translateX.value},
        {
          rotateZ: currentItem ? `${direction.value * rotateZ}deg` : '0deg',
        },
      ],
      opacity: index < currentIndex + maxVisibleItems ? 1 : opacity,
    };
  });
  const check = item?.appointmentDetail?.length > 1;

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: AppStyles.color.white, zIndex: dataLength - index},
      ]}>
      <View
        style={[
          styles.top,
          {
            alignItems: 'flex-start',
            marginTop: moderateScale(15),
          },
        ]}>
        <Text style={styles.textName}>{item?.patient?.patientName}</Text>

        <View>
          <Text style={[styles.time, {marginBottom: moderateScale(10)}]}>
            {item?.isAppointment
              ? `${moment(item?.appointmentStartDateTime).format(
                  'hh:mm A',
                )} - ${moment(item?.appointmentEndDateTime).format('hh:mm A')}`
              : null}
          </Text>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <View style={styles.opdView}>
              <Text style={styles.opd}>
                {item?.appointmentDetail[0]?.serviceName} (
                {item?.appointmentDetail[0]?.netAmount?.toLocaleString()})
              </Text>
            </View>

            {check ? (
              <View style={styles.numberView}>
                <Text style={styles.number}>
                  +{item?.appointmentDetail?.length - 1}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>

      {/* <View style={styles.bottom}>
          <View>
            <Text style={styles.text}>Valid thru</Text>
            <Text style={styles.text}>{item.exp}</Text>
          </View>
          <View>
            <Text style={styles.text}>Cvv</Text>
            <Text style={styles.text}>{item.cvv}</Text>
          </View>
        </View> */}

      <AppointmentCard
        onReschedule={onReschedule}
        onAddToQueue={onAddToQueue}
        onCancel={onCancel}
        onContact={onContact}
      />
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 10,
    borderWidth: 1,
    width: moderateScale(340),
    height: moderateScale(158),
    borderRadius: 8,
    paddingHorizontal: scale(10),
    borderColor: AppStyles.color.greyoutline,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textName: {
    fontSize: moderateScale(20),
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    width: '50%',
  },
  imageContainer: {
    width: 80,
    height: 40,
  },
  image: {
    width: 80,
    height: 40,
    resizeMode: 'contain',
  },
  middle: {
    flex: 2,
    justifyContent: 'center',
  },
  textNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'black',
  },
  text: {
    fontSize: 18,
    color: 'black',
  },
  bottom: {
    flex: 1,
    flexDirection: 'row',
    gap: 56,
  },

  time: {
    color: AppStyles.color.placeholder,
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.regular,
  },

  opd: {
    // backgroundColor:AppStyles.color.bluePrimary3,
    color: AppStyles.color.bluePrimary,
    fontSize: AppStyles.fontSize.small,
    fontFamily: AppStyles.fontTypes.semiBold,
    // padding:moderateScale(5),
    // paddingHorizontal:scale(10),
    // paddingVertical:verticalScale(3),
    // borderRadius:moderateScale(100)
  },

  number: {
    // backgroundColor:AppStyles.color.bluePrimary3,
    color: AppStyles.color.bluePrimary,
    fontSize: AppStyles.fontSize.small,
    fontFamily: AppStyles.fontTypes.semiBold,
    paddingBottom: verticalScale(1),
    // padding:moderateScale(5),
    // width:moderateScale(30),
    // height:moderateScale(30),
    // borderRadius:moderateScale(100)
  },

  opdView: {
    backgroundColor: AppStyles.color.bluePrimary3,
    paddingHorizontal: scale(10),
    paddingBottom: verticalScale(2),
    borderRadius: moderateScale(30),
  },

  numberView: {
    backgroundColor: AppStyles.color.bluePrimary3,
    borderRadius: moderateScale(200),
    width: moderateScale(25),
    height: moderateScale(25),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
