import {StyleSheet, Text, TouchableWithoutFeedback, View} from 'react-native';
import React from 'react';
import {ScrollView} from 'react-native-gesture-handler';
import styles from '../../GlobalStyles';
import {AppStyles} from '../../AppStyles';
import moment from 'moment';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Octicons from 'react-native-vector-icons/Octicons';

const SMSTerms = () => {
  return (
    <ScrollView>
      <TouchableWithoutFeedback>
        <View
          style={{
            width: '90%',
            alignSelf: 'center',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text
            style={[
              styles.H2,
              {marginBottom: hp(2), paddingLeft: 0, textAlign: 'center'},
            ]}>
            SMS Package {'\n'} Terms & Conditions
          </Text>
          <Text style={[styles.textSmall, {marginBottom: hp(2)}]}>
            By purchasing and/or using any SMS subscription provided by
            MyClinic, You give your concern and agree to abide by the Terms &
            Conditions listed below.
          </Text>
          <Text
            style={[
              styles.textSmall,
              {
                textAlign: 'left',
                color: AppStyles.color.textColor,
                marginBottom: hp(2),
              },
            ]}>
            This My Clinic App - SMS Package Terms & Conditions ("Agreement") is
            entered into between;{'\n'}
            {'\n'}Party A - My Clinic App, a product of Quantum Paradigm
            (Private) Limited also referred to as "QP" or "First Party" or “Our”
            or “Us” or “We”,{'\n'}
            {'\n'}AND{'\n'}
            {'\n'}Party B - Yourself, also referred to as "The Practitioner" or
            "Practitioner Name" or "You" or “Your” or “Yours” or “User” {'\n'}
            {'\n'}
            Upon your sign-up and use of the My Clinic App (The App).{'\n'}
            {'\n'}This Agreement governs your access to and use of the SMS
            feature of The App as a Practitioner and also through your Personal
            Assistant (PA) on the The App if you may so assign one. {'\n'}
            {'\n'}By signing up and using the App, you acknowledge that you have
            read, understood, and agree to be bound by the terms and conditions
            of this Agreement.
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
    </ScrollView>
  );
};

export default SMSTerms;

const data = [
  {
    title: 'Acceptance of Terms',
    text: `(A) By subscribing to or using the SMS package provided by us, you agree to abide by these Terms & Conditions. If you do not agree with any part of these terms, please refrain from using our SMS services`,
  },
  {
    title: 'Service Description',
    text: `(A) We offer SMS packages that will enable You to send out sms notifications to Your clients through our platform. The details of the package, including pricing, are outlined in The App.`,
  },
  {
    title: 'User Responsibilities',
    text: `(A) Accurate Information: Users are responsible for providing accurate and up-to-date information for SMS notifications or campaigns. \n\n(B) Compliance: Users must comply with all applicable laws and regulations regarding SMS communications.`,
  },
  {
    title: 'Pricing and Payment',
    text: `(A)  Billing: The pricing for SMS packages is detailed in The App. Users desirous of using the feature must prepay for the desired SMS package. \n\n(B) Payment: Payments must be made in advance.`,
  },
  {
    title: 'Limitations and Restrictions',
    text: `(A) SMS Package Period: All bought and paid for SMS packages have a validity of 1 month only from the date of purchase & will expire even if the package is fully or partially unutilised.
      \n\n(B) Prohibited Content: User must not send content that is illegal, harmful, or violates third-party rights
      \n\n(C) Abuse: QP reserves the right to suspend or terminate services if there is evidence of misuse or abuse.
      \n\n(D) Limitation of Reach: As a User you acknowledge the fact that an SMS or a series of SMS despite being sent from his/her profile using the QP portal may not reach the intended client of the User. This may be due to factors beyond Our control including, but not limited to, any restrictions put in place by the PTA (Pakistan Telecommunication Authority) or the clients own disabling of receiving of such messages on their mobile devices. User acknowledge the fact that such SMS despite being not received by their intended client will still be considered sent and stricken off from the User available balance.
      `,
  },
  {
    title: 'Privacy',
    text: `(A) Data Collection: We may collect and process User data as outlined in our Privacy Policy.
      \n\n(B) Security: We employ industry-standard security measures, but Users are advised to take additional precautions.`,
  },
  {
    title: 'Termination of Service',
    text: `We reserve the right to terminate or suspend SMS services at our sole discretion, with or without notice, in cases of misuse, non-payment, or violation of these Terms & Conditions.`,
  },
  {
    title: 'Changes to Terms & Conditions',
    text: `We may update these Terms & Conditions at any time. Users will be notified of such changes`,
  },
  {
    title: 'Disclaimer of Warranties',
    text: `We make no warranties, express or implied, regarding the SMS services provided`,
  },
  {
    title: 'Governing Law',
    text: `These Terms & Conditions are governed by the laws of Pakistan.`,
  },
  {
    title: 'Amendments',
    text: `We (Quantum Paradigm (Private) Limited) reserve the Right to modify or update this Agreement at any time by providing notice through The App. Your continued use of The App, after such modifications shall constitute, after your acceptance of the updated Agreement.    `,
  },
];
