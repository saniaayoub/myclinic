import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import WebViewThatOpensLinksInNavigator from '../../../../components/WebView';

const PaymentWebView = ({navigation, route}) => {
  useEffect(() => {
    console.log(route?.params?.source, 'aaabbbbbbbbbbbbbbbbbbb');
  });
  const [url, setUrl] = useState(route?.params?.source);
  return url ? (
    <View style={{flex: 1}}>
      <WebViewThatOpensLinksInNavigator
        url={url}
        setUrl={setUrl}
        navigation={navigation}
      />
    </View>
  ) : null;
};

export default PaymentWebView;

const styles = StyleSheet.create({});
