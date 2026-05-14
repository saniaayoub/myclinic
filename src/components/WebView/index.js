import React, {Component} from 'react';
import {WebView} from 'react-native-webview';
import {SafeAreaView, View, Linking} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

class WebViewThatOpensLinksInNavigator extends Component {
  constructor(props) {
    super(props);
    this.webView = React.createRef();
    console.log(props.url, 'bere');
  }
  render() {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          overflow: 'hidden',
          backgroundColor: '#fff',
          paddingBottom: moderateScale(50),
        }}>
        <WebView
          ref={ref => {
            this.webview = ref;
          }}
          source={{
            uri: this.props.url,
          }}
          style={{
            marginTop: moderateScale(20),
          }}
          onNavigationStateChange={event => {
            console.log('ev', event);
            if (event.title.includes('Success')) {
              console.log('success');
              this.props.setUrl('');
              // this.props.navigation.goBack();
            }
            // console.log(event, 'event');
          }}
        />
      </SafeAreaView>
    );
  }
}

export default WebViewThatOpensLinksInNavigator;
