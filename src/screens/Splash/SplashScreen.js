import React from 'react';
import {View, StyleSheet, StatusBar, Image} from 'react-native';

import Beta from '../../assets/components/Beta';
import colors from '../../assets/constants/colors';
import {height, width} from '../../assets/constants/constants';

class SplashScreen extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      maintenance: false,
    };
  }

  componentDidMount() {
    if (this.state.maintenance) {
      setTimeout(() => {
        this.props.navigation.navigate('Maintenance');
      }, 1000);
    } else {
      setTimeout(() => {
        this.props.navigation.navigate('Main');
      }, 1000);
    }
  }

  componentWillUnmount() {
    clearTimeout();
  }

  render() {
    return (
      <View style={styles.container}>
        <StatusBar
          animated
          translucent
          backgroundColor="rgba(0,0,0,0)"
          barStyle="dark-content"
        />
        <View style={styles.imageContainer}>
          <Image
            source={require('../../assets/images/logo.png')}
            style={styles.splashImage}
            resizeMethod="resize"
            resizeMode="contain"
          />
        </View>
        <Beta />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    height: height,
    width: width,
  },
  splashImage: {
    width: height * 0.3,
    height: height * 0.3,
    borderRadius: 15,
  },
});

export default SplashScreen;
