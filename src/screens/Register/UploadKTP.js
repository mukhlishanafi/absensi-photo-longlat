import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, Modal } from 'react-native';
import { Button, Divider } from 'react-native-elements';
import ImagePicker from 'react-native-image-picker';

import colors from '../../assets/constants/colors';
import CustomHeader from '../../assets/components/CustomHeader';
import globalStyles, { globalText } from '../../assets/globalStyles';
import { height } from '../../assets/constants/constants';
import TouchableItem from '../../assets/components/TouchableItem';
import Beta from '../../assets/components/Beta';

class UploadKTP extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      modal: false
    }
  }

  imagePickerCallback(res) {
    if (res.didCancel) {
      console.log('User cancelled image picker');
    } else if (res.error) {
      console.log('ImagePicker Error: ', res.error);
    } else if (res.customButton) {
      console.log('User tapped custom button: ', res.customButton);
    } else {
      // console.warn(res)
      this.props.navigation.navigate("RegisterForm")
      this.setState({ modal: false })
      const data = formData.append("photo", {
        name: res.name,
        type: res.type,
        uri: Platform.OS === "android" ? res.uri : res.uri.replace("file://", "")
      })
      this.props.userContext.setUser({ foto_identitas: res })
    }
    // console.log(this.props.userContext)
    // console.log(formData)
    // this.props.userContext.setUser({ foto_identitas: new FormData().append("foto_identitas", res.uri) })
  }

  render() {
    // console.warn(this.props)
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <ScrollView>
          <CustomHeader
            title='Unggah Foto KTP'
            goBack={() => this.props.navigation.goBack(0)}
          />
          <View style={globalStyles.$15innerContainer}>
            <View style={globalStyles.centerContainer}>
              <Image
                resizeMethod="resize"
                resizeMode="contain"
                style={{ width: "80%", height: height * 0.25, alignSelf: "center", marginBottom: height * 0.05, borderRadius: 8 }}
                source={require("../../assets/images/ktp.jpg")}
              />
            </View>
            <Text style={globalText.titleText}>Ketentuan:</Text>
            <Text style={{ ...globalText.titleText, fontWeight: 'normal' }}>- KTP Anda harus muat sepenuhnya sesuai kotak yang tersedia di kamera</Text>
            <Text style={{ ...globalText.titleText, fontWeight: 'normal' }}>- KTP Anda harus bisa dibaca dengan jelas dan tidak buram</Text>
            <Text style={{ ...globalText.titleText, marginTop: 32 }}>Catatan:</Text>
            <Text style={{ ...globalText.titleText, fontWeight: 'normal' }}>Seluruh data Anda aman dan rahasia di sistem kami</Text>
            <View style={{ width: "100%", alignItems: "center" }}>
              <Button
                title="AMBIL FOTO KTP"
                containerStyle={{ width: '90%', bottom: 0 }}
                buttonStyle={{ marginTop: 15, borderRadius: 25, backgroundColor: colors.blue2 }}
                onPress={() => this.setState({ modal: true })}
              />
              {/* <Button
              title="SELANJUTNYA"
              containerStyle={{ width: '90%' }}
              buttonStyle={{ marginTop: 15, borderRadius: 25, backgroundColor: colors.blue2 }}
              onPress={() => this.props.navigation.navigate("RegisterForm")}

            /> */}
            </View>
          </View>

          <Modal
            transparent={true}
            visible={this.state.modal}
            onRequestClose={() => this.setState({ modal: false })}
          >
            <TouchableItem onPress={() => this.setState({ modal: false })}>
              <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)' }}>
                <View style={{ backgroundColor: colors.white, height: height * 0.3, padding: 15 }}>
                  <Text style={[globalStyles.h1Center, { marginBottom: 20 }]}>Ambil Foto</Text>
                  <Divider />
                  <View style={[globalStyles.rowContainer, { justifyContent: "center", alignItems: "center" }]}>
                    <TouchableItem
                      // onPress={() => alert("Soon")}
                      onPress={() => {
                        this.setState({ modal: false })
                        this.props.navigation.navigate("Camera")
                      }}
                    // onPress={() => ImagePicker.launchCamera(null, this.imagePickerCallback.bind(this))}
                    >
                      <View style={{ width: "50%", height: "80%", marginTop: 20, justifyContent: "center" }}>
                        <Image
                          resizeMethod="resize"
                          resizeMode="contain"
                          source={require("../../assets/images/diaphragm.png")}
                          style={{ width: "100%", height: "50%" }}
                        />
                        <Text style={[globalStyles.h4Center, { marginTop: 10 }]}>Camera</Text>
                      </View>
                    </TouchableItem>
                    <TouchableItem
                      onPress={() => ImagePicker.launchImageLibrary({
                        noData: true
                      }, this.imagePickerCallback.bind(this))}
                    >
                      <View style={{ width: "50%", height: "80%", marginTop: 20, justifyContent: "center" }}>
                        <Image
                          resizeMethod="resize"
                          resizeMode="contain"
                          source={require("../../assets/images/photos.png")}
                          style={{ width: "100%", height: "50%" }}
                        />
                        <Text style={[globalStyles.h4Center, { marginTop: 10 }]}>Gallery</Text>
                      </View>
                    </TouchableItem>

                  </View>
                </View>
              </View>
            </TouchableItem>
          </Modal>

          <Beta />
        </ScrollView>
      </SafeAreaView>
    )
  }
};

const styles = StyleSheet.create({

});

export default UploadKTP;
