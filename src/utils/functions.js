import {Alert, Linking, PermissionsAndroid, Platform} from 'react-native';
import {check, PERMISSIONS, request, RESULTS} from 'react-native-permissions';
import Share from 'react-native-share';
import {setCamPermission} from '../redux/actions';
import moment from 'moment';
import PrescriptionTemplate from '../components/PrescriptionTemplate';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import {SMS_TYPES_ENUM} from './constants';

export const sendPDFViaWhatsApp = async ({tokenData}) => {
  try {
    let nmbr = tokenData?.cellNumber
      ?.replace('+', '')
      ?.replace(' ', '')
      ?.replace(' ', '');
    let shareOptions = {
      title: 'Share Token',
      social: Share.Social.WHATSAPP,
      message: `Token no:${tokenData?.token},\n Gender:${
        tokenData?.gender
      },\nAge:${tokenData?.age},\nDate:${moment().format('DD MMM, YYYY')}`,
      whatsAppNumber: nmbr,
    };
    await Share.shareSingle(shareOptions);
  } catch (error) {
    Alert.alert('Error while sending pdf to whatsapp');
  }
};

export const makeMsg = (type, smsData) => {
  try {
    let message = ``;

    if (smsData.smsIsIncludeClinicName) {
      message += `${clinic.clinicName}\n`;
    }
    if (type == SMS_TYPES_ENUM.APPOINTMENT_CREATION) {
      message += `${smsData?.patientTitle}. ${smsData?.patientName}, your ${smsData?.appointmentType} with ${smsData?.doctorTitle}. ${smsData?.doctorName} has been scheduled for ${smsData?.appointmentTime}.`;
      if (smsData?.smsIncludeNumber) {
        message += `\n\nFor queries please call ${smsData?.contactNumber}.`;
      }
    } else if (type == SMS_TYPES_ENUM.APPOINTMENT_REMINDER) {
      message += `${smsData?.patientTitle}. ${smsData?.patientName}, your appointment with ${smsData?.doctorTitle}. ${smsData?.doctorName} is at ${smsData.appointmentTime}.`;
      if (smsData?.smsIncludeNumber) {
        message += ` To reschedule or cancel please call ${smsData?.contactNumber}.`;
      }
    } else if (type == SMS_TYPES_ENUM.APPOINTMENT_CANCELLATION) {
      message += `${smsData?.patientTitle}. ${smsData?.patientName}, your appointment for ${smsData.appointmentTime} with ${smsData?.doctorTitle}. ${smsData?.doctorName} has been cancelled.`;
      if (smsData?.smsIncludeNumber) {
        message += ` For queries please call ${smsData?.contactNumber}.`;
      }
    } else if (type == SMS_TYPES_ENUM.APPOINTMENT_RESCHEDULED) {
      message += `${smsData?.patientTitle}. ${smsData?.patientName}, your appointment with ${smsData?.doctorTitle}. ${smsData?.doctorName} has been rescheduled for ${smsData.appointmentTime}.`;
      if (smsData?.smsIncludeNumber) {
        message += ` For queries please call ${smsData?.contactNumber}.`;
      }
    } else if (type == SMS_TYPES_ENUM.INVOICE) {
      message += `${smsData?.patientTitle}. ${smsData?.patientName}, your invoice from ${smsData?.doctorTitle}. ${smsData?.doctorName} is ready! Use your number to view the link https://${smsData.url}`;
      if (smsData?.smsIncludeNumber) {
        message += `\n\nFor queries please call ${smsData?.contactNumber}.`;
      }
    } else if (type == SMS_TYPES_ENUM.PRESCRIPTION) {
      message += `${smsData?.patientTitle}. ${smsData?.patientName}, your prescription from ${smsData?.doctorTitle}. ${smsData?.doctorName} is ready! Use your number to view the link https://${smsData.url}`;
      if (smsData?.smsIncludeNumber) {
        message += `\n\nFor queries please call ${smsData?.contactNumber}.`;
      }
    } else {
      throw errorResponse('Type selected does not exist.');
    }
    return message;
  } catch (e) {
    console.log('err', e);
  }
};

export const convertDuration = inputString => {
  if (inputString?.includes('Year') || inputString?.includes('Year(s)')) {
    return 'Yrs';
  } else if (
    inputString?.includes('Month') ||
    inputString?.includes('Month(s)')
  ) {
    return 'Mon';
  } else if (inputString?.includes('Day') || inputString?.includes('Day(s)')) {
    return 'Day';
  }
  return ''; // Return an empty string if no match is found
};

export const handleMessaging = async (mobileNumber, msg) => {
  const phoneNumber = mobileNumber;
  const message = msg; // Replace with your desired pre-filled message
  Linking.openURL(`sms:${phoneNumber}?body=${message}`)
    .then(res => {
      console.log(res, 'res§');
    })
    .catch(error => {
      console.log(error);
    });
  // Linking.openURL('whatsapp://send?text=hello&phone=xxxxxxxxxxxxx')
};

export const sendSMS = (phoneNumber, message, type) => {
  let shareOptions;

  if (type === 'sms') {
    shareOptions = {
      social: Share.Social.SMS, // Specify SMS as the share method
      recipient: phoneNumber, // Array of phone numbers
      message: message, // Pre-filled message
    };
  } else {
    const whatsAppNumber = phoneNumber?.replace('+', '')?.replace(/\s+/g, '');

    shareOptions = {
      social: Share.Social.WHATSAPP,
      message: message,
      whatsAppNumber: whatsAppNumber,
      failOnCancel: false,
    };
  }

  Share.shareSingle(shareOptions)
    .then(res => console.error('Shared successfully:', res))
    .catch(err => console.log('Error sharing to WhatsApp:', err));
};

export const openWhatsApp = (phoneNumber, message) => {
  const url = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(
    message,
  )}`;

  Linking.canOpenURL(url)
    .then(supported => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('WhatsApp is not installed on this device.');
      }
    })
    .catch(err => console.error('Error opening WhatsApp', err));
};

export const handleMultiMessaging = (mobileNumber, msg) => {
  const message = msg; // Replace with your desired pre-filled message
  Linking.openURL(`sms:${mobileNumber}?body=${message}`);
};

export const checkCameraPermission = async (dispatch: any) => {
  try {
    const result = await check(
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.CAMERA
        : PERMISSIONS.ANDROID.CAMERA,
    );

    const res = await handlePermissionResult(result, dispatch);

    // Ensure permission result is fully resolved
    console.log(res, 'result', result);
    return res; // Explicitly return a promise
  } catch (error) {
    console.error('Permission error:', error);
    return false; // Handle the error case appropriately
  }
};

export const hasChanges = (array1, array2) => {
  // Convert array1 to a Map for efficient lookup
  const map1 = new Map(array1.map(item => [JSON.stringify(item), item]));

  // Loop through array2 to check for changes or new objects
  for (const item2 of array2) {
    const key = JSON.stringify(item2);
    // Check if the object exists in map1
    if (!map1.has(key)) {
      const matchingItem = [...map1.values()].find(
        item1 =>
          item1.serviceId === item2.serviceId &&
          item1.serviceName === item2.serviceName &&
          item1.serviceFees === item2.serviceFees,
      );
      // If a matching object is found, check for count changes
      if (matchingItem) {
        if (matchingItem.count !== item2.count) {
          return true; // Count has changed
        }
      } else {
        return true; // New object found
      }
    }
  }

  // Also check if array1 has items not present in array2
  const map2 = new Map(array2.map(item => [JSON.stringify(item), item]));
  for (const item1 of array1) {
    const key = JSON.stringify(item1);
    if (!map2.has(key)) {
      return true; // Missing object in array2
    }
  }

  return false; // No changes found
};
export const generatePrescriptionPDF = async ({data}) => {
  try {
    const htmlContent = PrescriptionTemplate(data);

    const cacheDir = Platform.select({
      android: RNFS.CachesDirectoryPath,
      ios: RNFS.CachesDirectoryPath,
    });

    const filePath = `${cacheDir}/MyClinic-Prescription.pdf`;

    let fileExists = await RNFS.exists(filePath);

    if (fileExists) {
      const unlink = await RNFS.unlink(filePath);
    }

    const htmlOptions = {
      html: htmlContent,
      fileName: `MyClinic-Prescription`,
      directory: 'Documents',
    };

    const file = await RNHTMLtoPDF.convert(htmlOptions);
    await RNFS.moveFile(file.filePath, filePath);

    return filePath;
  } catch (error) {
    console.error('Error generating PDF:', error);
    Alert.alert('Error generating pdf');
    // Toast.show({
    //   type: 'error',
    //   text1: t('ERROR_GENERATING_PDF'),
    // });

    return null;
  }
};
export const checkFilePermissions = async () => {
  if (Platform.OS === 'android') {
    if (Platform.Version < 30) {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      ]);

      if (
        granted[PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE] !==
          PermissionsAndroid.RESULTS.GRANTED ||
        granted[PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE] !==
          PermissionsAndroid.RESULTS.GRANTED
      ) {
        // Toast.show({
        //   type: 'error',
        //   text1: t('PLEASE_ALLOW_STORAGE_PERMISSIONS_TO_GENERATE_PDF'),
        // });
        Alert.alert('Please allow storage permission to generate pdf.');

        return false;
      }
    }
  } else if (Platform.OS === 'ios') {
    const result = await request(PERMISSIONS.IOS.MEDIA_LIBRARY);

    if (result !== RESULTS.GRANTED) {
      Alert.alert('Please allow storage permission to generate pdf.');

      return false;
    }
  }

  return true;
};

export const groupAndCountServices = services => {
  const serviceMap = new Map();

  services?.forEach(service => {
    const key = service.serviceId + '-' + service.serviceName; // Unique key for grouping
    if (serviceMap.has(key)) {
      // Increment count if the service already exists
      const existingService = serviceMap.get(key);
      existingService.count += 1;
    } else {
      // Add new service with count = 1
      serviceMap.set(key, {...service, count: 1});
    }
  });

  // Convert map values to an array and modify the result based on conditions
  return Array.from(serviceMap.values()).map(service => {
    if (service.serviceName === 'OPD') {
      delete service.count; // Remove count for OPD
    }
    return service;
  });
};

const handlePermissionResult = async (result, dispatch) => {
  // const {t} = useTranslation();
  let check;
  switch (result) {
    case RESULTS.UNAVAILABLE:
      Alert.alert('Camera unavailable error');
      check = false;
      break;
    case RESULTS.DENIED:
      dispatch(setCamPermission(result));

      const requestP = await request(
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.CAMERA
          : PERMISSIONS.ANDROID.CAMERA,
      );

      check = await handlePermissionResult(requestP, dispatch);
      break;
    case RESULTS.GRANTED:
      dispatch(setCamPermission(result));
      check = true;
      // navigationRef.navigate(screen, data);
      break;
    case RESULTS.BLOCKED:
      console.log('block', result);
      Alert.alert('Camera Permission Blocked');
      check = false;
      break;
    default:
      Alert.alert('Camera Permission Blocked');
      check = false;
      break;
  }
  return check;
};
