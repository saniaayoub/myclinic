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
import {useDispatch} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import {setRouteFlag} from '../../redux/actions';

const PrivacyPolicy = () => {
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
                  Privacy Policy
                </Text>
                <Text
                  style={{
                    color: AppStyles.color.textColor,
                    fontSize: AppStyles.fontSize.normalSmall,
                    fontFamily: AppStyles.fontTypes.semiBold,
                    marginLeft: moderateScale(10),
                    lineHeight: moderateScale(20),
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
              At Quantum Paradigm, we are committed to protecting your privacy
              and ensuring the security of your personal information. {'\n\n'}
              This Privacy Policy outlines our practices regarding the
              collection, use, disclosure, and protection of the information you
              provide when using our MyClinic application. We take your privacy
              seriously and strive to be transparent about how we handle your
              data. {'\n\n'}
              By using our application, you consent to the terms and practices
              described in this Privacy Policy. Please take a moment to
              familiarize yourself with this document to understand how your
              information is utilized and safeguarded.{'\n\n'}
              If you have any questions or concerns about your privacy, please
              contact us at info@quantumparadigm.io. Your trust is important to
              us, and we are dedicated to maintaining the highest standards in
              data protection.
            </Text>
            {/* {data.map(e => {
              return (
                <>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignSelf: 'flex-start',
                      alignItems: 'center',
                      // paddingLeft: wp(),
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
            })} */}
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </View>
  );
};

export default PrivacyPolicy;

const data = [
  {
    title: 'App Access and Use',
    text: `(a) Eligibility: By signing up and using the App, you represent and warrant that you are a Personal Assistant (PA) and you are providing services through the App.
    \n(b) License Grant: Subject to your compliance with the terms of this Agreement, we grant you a limited, non-exclusive, non-transferable, and revocable license to access and use the App solely for the purpose of providing a means to streamline your efforts as a Personal Assistant (PA) through the App.
    \n(c) Sub User Account: You are a sub user added by Doctor to become their Personal Assistant (PA) through this App. You are required to create a sub user account to access the App. You agree to provide accurate, complete, and up-to-date information during the registration process and to keep your account credentials confidential. You are solely responsible for all activities that occur under your account.
    \n(d) Patient Registration & Sequence Management: Through the My Clinic App, you may register patients of associated Doctors, manage their sequence and also monitor their clinic cash collection. You agree to provide services in accordance with applicable laws, regulations, and professional standards. You acknowledge that you are solely responsible for all entries and interactions of patients, and we shall not be liable for any & all acts or omissions by you.
    \n(f) Compliance with Laws: You agree to comply with all applicable laws, rules, and regulations governing the provision of medical services, patient privacy, and data protection, including but not limited to any local laws and regulations.
    \n(g) Prohibited Activities: You shall not use the App for any unlawful, fraudulent, or malicious purposes, including but not limited to unauthorized access, data breaches, or dissemination of patient information. You shall not engage in any activity that may harm our reputation or disrupt the operation of the App. In breaching this clause you indemnify us and you claim sole responsibility of any and all consequences of the same.`,
  },
  {
    title: 'Intellectual Property',
    text: `(a) Ownership: The App and all intellectual property rights associated with it are and shall remain our exclusive property. This Agreement does not grant you any ownership rights or licenses in the App, except as expressly provided herein.
    \n(b) Feedback: If you provide any suggestions, ideas, or feedback regarding the App ("Feedback"), you hereby grant the Clinic a non-exclusive, royalty-free, perpetual, irrevocable, and worldwide license to use, reproduce, modify, distribute, and exploit such Feedback for any purpose without any obligation to you whatsoever.`,
  },
  {
    title: 'Data Privacy and Security',
    text: `(a) Data Collection and Use: By using the My Clinic App, you acknowledge and agree that we may collect, store, process, and use your personal information and patient data in accordance with our Privacy Policy. You are responsible for obtaining patient consent and complying with applicable privacy laws and regulations regarding the collection and use of patient data.
    \n(b) Security: We employ reasonable security measures to protect your personal information and patient data. However, you acknowledge that no data transmission over the internet or storage system can be guaranteed to be 100% secure, and we are not liable for any unauthorized access, loss, or alteration of data.`,
  },

  {
    title: 'Termination',
    text: `(a) Termination by User: Should the user opts to discontinue using the App, may do so by not using the App for the subscription period or deactivating their account. Please also note that there is a no refund policy. Furthermore you may opt to not renew your subscription once the live one expires.
    \n(b) Termination by Us: Should there be any misrepresentation whatsoever by you with regards to the information provided by you or with regards to our product(s) / service(s), misuse of our product(s) / service(s) by you, any fraudulent activity performed by you with respect to our product(s) / service(s), etc. Your account will first be temporarily suspended, giving you a chance to provide reasonable evidence of the contrary. Failure in doing so will abort your access to the account and the account will no longer be yours. In such a case you indemnify us from any liability on account of your actions / activities.`,
  },
  {
    title: 'Clinical & Bio Data Collection',
    text: `(a) Patient Data Collection: The App may collect and store clinical and bio data of patients ("Patient Data") as part of the medical consultation process. Patient Data may include but is not limited to medical history, diagnostic reports, treatment plans, and vital signs. You acknowledge and agree that the collection and use of Patient Data shall be in compliance with applicable privacy laws and regulations and the Clinic's Privacy Policy.
    \n(b) Consent and Confidentiality: You are responsible for obtaining patient consent for the collection, use, and disclosure of their Patient Data through the My Clinic App. You shall treat all Patient Data as confidential and shall not disclose it to any third party without proper authorization, unless required by law or as necessary to provide medical services to the patient.
    \n(c) Data Accuracy and Integrity: You agree to ensure the accuracy, completeness, and integrity of the Patient Data you enter or access through the App. You shall promptly update any inaccuracies or discrepancies in the Patient Data and notify us of any potential data breaches or security incidents.`,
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
    text: `This Agreement shall be governed by and construed in accordance with the laws of Pakistan.`,
  },
  {
    title: 'Amendments',
    text: `We (Quantum Paradigm (Private) Limited) reserve the right to modify or update this Agreement at any time by providing notice through the App. Your continued use of the App, after such modifications shall constitute, after your acceptance of the updated Agreement.`,
  },
];
