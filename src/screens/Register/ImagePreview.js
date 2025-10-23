import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { Button } from 'react-native-elements';

import globalStyles from '../../assets/globalStyles';
import { width, height } from '../../assets/constants/constants';
import colors from '../../assets/constants/colors';

class ImagePreview extends React.PureComponent {
  render() {
    return (
      <View style={[globalStyles.container, { backgroundColor: "black", justifyContent: 'center', alignItems: "center" }]}>
        <View style={{ width: width, height: height * 0.5, marginBottom: height * 0.15 }}>
          <Image
            // source={{ uri: this.props.navigation.state.params.image.uri }}
            source={require('../../assets/images/ktp.jpg')}
            style={{ width: "100%", height: "100%" }}
            resizeMethod="resize"
            resizeMode="contain"
          />
        </View>
        <Button
          title="SIMPAN"
          onPress={() => {
            const res = this.props.navigation.state.params.image;
            this.props.navigation.navigate("RegisterForm", { foto_identitas: this.props.navigation.state.params.image })
            this.setState({ modal: false })
            const data = formData.append("photo", {
              name: res.name,
              type: res.type,
              uri: Platform.OS === "android" ? res.uri : res.uri.replace("file://", "")
            })
            // this.props.userContext.setUser({ foto_identitas: this.props.navigation.state.params.image })
          }}
          buttonStyle={{ borderRadius: 0, borderColor: colors.green2, marginVertical: 15, height: (height * 0.065) - 3, width: (width * 0.8) - 3 }}
          titleStyle={{ color: colors.white }}
        />
        <Button
          title="AMBIL FOTO ULANG"
          onPress={() => this.props.navigation.navigate("Camera")}
          buttonStyle={{ borderRadius: 0, borderColor: colors.green2, height: (height * 0.065) - 3, width: (width * 0.8) - 3 }}
          titleStyle={{ color: colors.white }}
        />
      </View>
    )
  }
};

const styles = StyleSheet.create({

});

export default ImagePreview;

const formData = new FormData();
