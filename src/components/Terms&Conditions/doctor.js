import {StyleSheet, Text, TouchableWithoutFeedback, View} from 'react-native';
import React, {useEffect} from 'react';
import {ScrollView} from 'react-native-gesture-handler';
import styles from '../../GlobalStyles';
import {AppStyles} from '../../AppStyles';
import moment from 'moment';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Octicons from 'react-native-vector-icons/Octicons';
import Icon from '../../screens/Hannan/Component/Icon';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import CustomButton from '../Button';
import {useDispatch} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import {setRouteFlag} from '../../redux/actions';

const DoctorTerms = ({navigation, route}) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      dispatch(setRouteFlag(true));
    }
  }, [isFocused]);

  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <ScrollView>
        <TouchableWithoutFeedback>
          <View
            style={{
              width: '90%',
              alignSelf: 'center',
            }}>
            <View
              style={{
                flexDirection: 'row',
                borderRadius: moderateScale(5),
                borderWidth: 1,
                marginVertical: verticalScale(10),
                paddingVertical: verticalScale(10),
                paddingHorizontal: moderateScale(20),
                alignItems: 'center',
                borderColor: AppStyles.color.greyoutline,
              }}>
              <View>
                <Icon
                  iconName={'file-edit-outline'}
                  IconType={'MaterialCommunityIcons'}
                  size={moderateScale(25)}
                />
              </View>

              <View>
                <Text
                  style={{
                    color: AppStyles.color.textColor,
                    fontSize: AppStyles.fontSize.content,
                    fontFamily: AppStyles.fontTypes.semiBold,
                    marginLeft: moderateScale(10),
                  }}>
                  Terms of Services
                </Text>
                <Text
                  style={{
                    color: AppStyles.color.textColor,
                    fontSize: AppStyles.fontSize.normalSmall,
                    fontFamily: AppStyles.fontTypes.semiBold,
                    marginLeft: scale(10),
                  }}>
                  Last updated on {moment(new Date()).format('DD-MM-YYYY ')}
                  {''}{' '}
                </Text>
              </View>
            </View>

            <Text
              style={[
                styles.textSmall,
                {
                  textAlign: 'left',
                  color: AppStyles.color.textColor,
                  marginBottom: hp(2),
                },
              ]}>
              This My Clinic App - Practitioner Terms of Use ("Agreement") is
              entered into between [My Clinic App] ("QP," "Quantum Paradigm
              (Private) Limited," or "First Party" or “our” or “us” or “we”) and
              you ("Practitioner Name" or "you" or “your” or “yours” or “User”)
              upon your sign-up and use of the My Clinic App (the "App"). This
              Agreement governs your access to and use of the App as a
              Practitioner. By signing up and using the App, you acknowledge
              that you have read, understood, and agree to be bound by the terms
              and conditions of this Agreement.
            </Text>
            {data.map(e => {
              return (
                <>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignSelf: 'flex-start',
                      alignItems: 'center',
                      // paddingLeft: wp(4),
                    }}>
                    <Octicons
                      name={'dot-fill'}
                      size={20}
                      style={{marginBottom: 7}}
                      color={AppStyles.color.textColor}
                    />
                    <Text
                      style={[
                        styles.H2,
                        {
                          textAlign: 'left',
                          fontSize: AppStyles.fontSize.normal,
                          marginBottom: hp(2),
                        },
                      ]}>
                      {e.title}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.textSmall,
                      {
                        color: AppStyles.color.textColor,
                        marginBottom: hp(2),
                      },
                    ]}>
                    {e.text}
                  </Text>
                </>
              );
            })}
          </View>
        </TouchableWithoutFeedback>
        <View style={[{alignItems: 'center', marginBottom: moderateScale(20)}]}>
          <CustomButton
            onPress={() => {
              route?.params?.setAgreeCheck(true);
              navigation.goBack();
            }}
            title={'Accept and Continue'}
            fontSize={AppStyles.fontSize.normal}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default DoctorTerms;

const data = [
  {
    title: 'App Access and Use',
    text: `(a) Eligibility: By signing up and using the App, you represent and warrant that you are a licensed medical professional eligible to practice medicine within the locality/jurisdiction in which you are providing services through the App.\n \n(b) License Grant: Subject to your compliance with the terms of this Agreement, we grant you a limited, non-exclusive, non-transferable, and revocable license to access and use the App solely for the purpose of providing a means to streamline your medical practice through the App.\n \n(c) User Account: You will be required to create a user account to access the App. You agree to provide accurate, complete, and up-to-date information during the registration process and to keep your account credentials confidential. You are solely responsible for all activities that occur under your account. \n \n(d) Sub User-Account: You may, also for the ease of your clinic management, a sub-user for your personal assistant. \n \n(e) Patient Registration & Sequence Management: Through the My Clinic App, you mayregister your patients, manage their sequence, monitor your cliniccash collection, book followup appointments, . You agree to provideservices in accordance with applicable laws, regulations, andprofessional standards. You acknowledge that you are solelyresponsible for all diagnoses, treatments, and interactions withpatients, and we shall not be liable for any & all acts or omissionsby you. \n \n(f) Compliance with Laws: You agree to comply withall applicable laws, rules, and regulations governing the provision ofmedical services, patient privacy, and data protection, including butnot limited to any local laws and regulations.\n \n(g) Prohibited Activities: You shall not use the App for any unlawful, fraudulent, ormalicious purposes, including but not limited to unauthorized access,data breaches, or dissemination of patient information. You shall notengage in any activity that may harm our reputation or disrupt theoperation of the App. In breaching this clause you indemnify us andyou claim sole responsibility of any and all consequences of the same.`,
  },
  {
    title: 'Intellectual Property',
    text: `(a) Ownership: The App and all intellectual property rights associated with it are and shall remain our exclusive property. This Agreement does not grant you any ownership rights or licenses in the App, except as expressly provided herein.\n\n(b) Feedback: If you provide any suggestions, ideas, or feedback regarding the App ("Feedback"), you hereby grant the Clinic a non-exclusive, royalty-free, perpetual, irrevocable, and worldwide license to use, reproduce, modify, distribute, and exploit such Feedback for any purpose without any obligation to you whatsoever.
    `,
  },
  {
    title: 'Data Privacy and Security',
    text: `(a) Data Collection and Use: By using the My Clinic App, you acknowledge and agree that we may collect, store, process, and use your personal information and patient data in accordance with our Privacy Policy. You are responsible for obtaining patient consent and complying with applicable privacy laws and regulations regarding the collection and use of patient data.\n\n(b) Security: We employ reasonable security measures to protect your personal information and patient data. However, you acknowledge that no data transmission over the internet or storage system can be guaranteed to be 100% secure, and we are not liable for any unauthorized access, loss, or alteration of data.
    `,
  },

  {
    title: 'Termination',
    text: `(a) Termination by User: Should the user opts to discontinue using the App, may do so by not using the App for the subscription period or deactivating their account. Please also note that there is a no refund policy. Furthermore you may opt to not renew your subscription once the live one expires. \n\n(b) Termination by Us: Should there be any misrepresentation whatsoever by you with regards to the information provided by you or with regards to our product(s) / service(s), misuse of our product(s) / service(s) by you, any fraudulent activity performed by you with respect to our product(s) / service(s), etc. Your account will first be temporarily suspended, giving you a chance to provide reasonable evidence of the contrary. Failure in doing so will abort your access to the account and the account will no longer be yours. In such a case you indemnify us from any liability on account of your actions / activities.
    `,
  },
  {
    title: 'Clinical & Bio Data Collection',
    text: `(a) Patient Data Collection: The App may collect and store clinical and bio data of patients ("Patient Data") as part of the medical consultation process. Patient Data may include but is not limited to medical history, diagnostic reports, treatment plans, and vital signs. You acknowledge and agree that the collection and use of Patient Data shall be in compliance with applicable privacy laws and regulations and the Clinic's Privacy Policy.\n\n(b) Consent and Confidentiality: You are responsible for obtaining patient consent for the collection, use, and disclosure of their Patient Data through the My Clinic App. You shall treat all Patient Data as confidential and shall not disclose it to any third party without proper authorization, unless required by law or as necessary to provide medical services to the patient.\n\n(c) Data Accuracy and Integrity: You agree to ensure the accuracy, completeness, and integrity of the Patient Data you enter or access through the App. You shall promptly update any inaccuracies or discrepancies in the Patient Data and notify us of any potential data breaches or security incidents.`,
  },
  {
    title: 'Ownership Rights',
    text: `(a) App Ownership: The App, including its software, design, features, and functionality, is solely owned by Quantum Paradigm (Private) Limited and is protected by copyright, trademark, and other intellectual property laws. You acknowledge that we retain all rights, title, and interest in and to the App, including any updates, enhancements, or modifications thereto.
    \n(b) License Restrictions: Except as expressly permitted under this Agreement, you shall not copy, modify, distribute, reverse engineer, decompile, or create derivative works of the App. You shall not remove, alter, or obscure any copyright, trademark, or proprietary notices displayed within the App.
    \n(c) Feedback Ownership: Any feedback, suggestions, or ideas provided by you regarding the App shall be considered our sole and exclusive property. We may use, implement, or modify such feedback without any obligation to you, and you hereby waive any rights or claims in connection with such feedback.`,
  },
  {
    title: 'Indemnification',
    text: `You agree to indemnify, defend, and hold harmless Quantum Paradigm (Private) Limited, its affiliates, officers, directors, employees, and agents from any claims, liabilities, damages, losses, or expenses (including reasonable attorneys' fees) arising out of or in connection with your use of the App, your provision of medical services, or any violation of this Agreement or applicable laws.`,
  },
  {
    title: 'Governing Law and Dispute Resolution',
    text: `This Agreement shall be governed by and construed in accordance with the laws of Pakistan. `,
  },
  {
    title: 'Amendments',
    text: `We (Quantum Paradigm (Private) Limited) reserve the right to modify or update this Agreement at any time by providing notice through the App. Your continued use of the App, after such modifications shall constitute, after your acceptance of the updated Agreement.
    `,
  },
];
