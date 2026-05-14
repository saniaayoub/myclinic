import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import {AppStyles} from '../../AppStyles';
import {moderateScale} from 'react-native-size-matters';
import styless from '../../GlobalStyles';
import CustomButton from '../Button';
import moment from 'moment';
import {sendPDFViaWhatsApp} from '../../utils/functions';

const Token = ({data, setSuccessToken}) => {
  return (
    <View style={[styles.container, {backgroundColor: AppStyles.color.white}]}>
      <View style={styles.card}>
        <View style={styles.iconContainer}>
          {/* Placeholder for the icon, can use any icon library */}

          <Image
            source={require('../../assets/images/Receipt.png')}
            resizeMode="cover"
            style={{height: '100%', width: '100%'}}
          />
        </View>

        <Text style={[styless.heading]}>Token # {data?.token}</Text>
        <View style={styles.separator} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>Cell Number</Text>
          <Text style={styles.value}>{data?.cellNumber}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Gender</Text>
          <Text style={styles.value}>{data?.gender}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Age</Text>
          <Text style={styles.value}>{data?.age}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{data?.email}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Date</Text>
          <Text style={styles.value}>{moment().format('DD MMM, YYYY')}</Text>
        </View>

        <View style={styles.separator} />
        <View style={{width: '100%', alignSelf: 'center'}}>
          <CustomButton
            title={'Share Via WhatsApp'}
            onPress={() => sendPDFViaWhatsApp({tokenData: data})}
            leftIcon={'whatsapp'}
            marginB={moderateScale(20)}
            marginT={moderateScale(20)}
            MarginR={moderateScale(20)}
            Width={'100%'}
          />
          <CustomButton
            onPress={() => {
              setSuccessToken(false);
            }}
            title={'Create New Token'}
            marginB={moderateScale(20)}
            MarginR={moderateScale(20)}
            color={AppStyles.color.white}
            borderColor={AppStyles.color.greyoutline}
            Width={'100%'}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f0f4ff',
    flex: 1,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#e9e6ff',
    padding: 8,
    borderRadius: 8,
    width: '100%',
  },
  headerText: {
    fontSize: 18,
    color: '#4A4A4A',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 16,
    width: '90%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    backgroundColor: AppStyles.color.bluePrimary3,
    padding: 8,
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: 50,
  },
  iconText: {
    fontSize: 24,
    color: '#4A4A4A',
  },

  separator: {
    borderBottomColor: AppStyles.color.placeholder,
    borderBottomWidth: 1,
    width: '100%',
    borderStyle: 'dashed',
    marginVertical: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 4,
  },
  label: {
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.fontSize.normal,
  },
  value: {
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.textColor,
    fontWeight: '600',
  },
  shareButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginVertical: 8,
  },
  generateButton: {
    borderColor: '#007AFF',
    borderWidth: 1,
    paddingVertical: 10,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default Token;
