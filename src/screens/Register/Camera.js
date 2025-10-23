import React from 'react';
import { View, Text, StyleSheet, Image, Modal } from 'react-native';
import { RNCamera } from 'react-native-camera';

import { width, height } from '../../assets/constants/constants';
import colors from '../../assets/constants/colors';
import TouchableItem from '../../assets/components/TouchableItem';
import globalStyles from '../../assets/globalStyles';

const PendingView = () => (
  <View
    style={{
      flex: 1,
      backgroundColor: 'lightgreen',
      justifyContent: 'center',
      alignItems: 'center',
      width: "100%"
    }}
  >
    <Text>Waiting</Text>
  </View>
);

class ScanKTP extends React.PureComponent {

  constructor(props) {
    super(props);
    this.state = {
      data: {},
      arrNIK: [],
      nik: "",
      nikModal: false,
      image: "",
      imageData: {},
      birthdate: "",
      saving: false
    }
  }

  renderBound() {
    if (this.state.data !== {} && this.state.data.textBlocks) {
      if (this.state.data.textBlocks.length > 0) {
        return this.state.data.textBlocks.map((text, index) => {
          // console.warn(text)
          const { y, x } = text.bounds.origin;
          const { width, height } = text.bounds.size
          return (
            <View style={{
              borderWidth: 1.5,
              width: width,
              height: height,
              zIndex: index,
              top: y,
              left: x,
              position: "absolute",
              borderColor: "yellow"
            }}
              key={index}
            />
          )
        })
      }
    }
  }

  // onFindAndJoinNik(data) {
  //   return new Promise((resolve, reject) => {

  //   })
  // }

  async onTextRecognized(data) {
    try {
      // console.warn("called")
      this.setState({ data: data })
      data.textBlocks.forEach((text) => {
        let filteredDate = text.value.indexOf("-");
        if (filteredDate > -1) {
          const birthdate = text.value.replace(/\D/g, "");
          if (birthdate.length === 8) {
            this.setState({ birthdate })
          }
        }
      })
      const symbolRegex = /[$-/:-?{-~!"^_`\-\.\[\]]/g
      const filteredtextBlocks = data.textBlocks.filter((data) => !symbolRegex.test(data.value))
      for (let element of filteredtextBlocks) {
        const nik = element.value.replace(/\D/g, "").replace(/\凸/g, "8").replace("b", "6").replace("O", "0");
        if (nik.length > 8) {
          this.setState((prevState) => ({
            arrNIK: [
              ...prevState.arrNIK,
              nik
            ]
          })
          )
        }
      }

      // if (this.state.arrNIK.length >= 1) {
      //   let longest = 0;
      //   let i = null;
      //   let fixedNik = "";
      //   for (let [index, nik] of this.state.arrNIK) {
      //     if (nik.length > longest) {
      //       longest = nik.length;
      //       i = index;
      //       fixedNik = this.state.arrNIK[i]
      //     }
      //   }
      // }

      if (this.state.arrNIK.length > 0) {
        this.setState({ nik: this.state.arrNIK[0], data: [] }, () => this.takePicture())
      }
    } catch (error) {
      console.warn("error", error)
    }
  }

  renderImage() {
    if (this.state.image) {
      return (
        <Image source={{ uri: this.state.image }} style={{ width: 300, height: 300 }} resizeMode="contain" />
      )
    }
    return null
  }

  async cropImage(image) {
    try {
      this.setState({ image: image.uri, saving: false })
      this.props.navigation.navigate("ImagePreview", { image: image })
      // const image = this.state.imageData
      // console.warn(image)
      // ImageEditor.cropImage(image.uri, {
      //   offset: {
      //     x: image.width * 0.05,
      //     y: image.height * 0.37
      //   },
      //   size: {
      //     width: image.width * 0.9,
      //     height: image.height * 0.3
      //   }
      // })
      //   .then((uri) => {
      //     const data = {
      //       ktpUrl: uri
      //     }
      //     // alert(uri)
      //     // this.props.navigation.state.params.updateData(data)
      //     this.props.navigation.navigate("ImagePreview", { image: image })
      //   })
      //   .catch((err) => console.warn(err))

    }
    catch (error) {
      console.warn(error)
    }
  }

  async takePicture(camera) {
    const options = { quality: 0.5, base64: false, doNotSave: false };
    this.setState({ saving: true })
    const image = await this.camera.takePictureAsync(options);
    // console.log(image)
    this.cropImage(image);
    this.setState({ imageData: image })
  };

  render() {
    return (
      <View style={styles.container}>
        <RNCamera
          ref={ref => { this.camera = ref; }}
          style={styles.preview}
          // onTextRecognized={this.state.nik.length > 1 && this.state.birthdate.length > 1 ? null : this.onTextRecognized.bind(this)}
          type={RNCamera.Constants.Type.back}
          flashMode={RNCamera.Constants.FlashMode.off}
          androidCameraPermissionOptions={{
            title: 'Permission to use camera',
            message: 'We need your permission to use your camera',
            buttonPositive: 'Ok',
            buttonNegative: 'Cancel',
          }}
        >
          {({ camera, status }) => {
            if (status !== 'READY') return <PendingView />;
            return (
              <>
                <View style={{ position: "absolute", backgroundColor: "transparent", width: width, height: height, top: height * 0.35, left: width * 0.05 }}>
                  <View style={{ width: width * 0.9, borderRadius: 7, height: height * 0.3, borderWidth: 1, backgroundColor: "rgba(0,0,0,0.0)", borderColor: colors.white }}>
                  </View>
                </View>
                <View style={{ flex: 1, height: height, paddingBottom: 25, position: "absolute", justifyContent: "flex-end" }}>
                  <TouchableItem onPress={this.takePicture.bind(this)}>
                    <View style={{ backgroundColor: colors.white, padding: 10 }}>
                      <Text style={globalStyles.h3Center}>Ambil Gambar</Text>
                    </View>
                  </TouchableItem>
                </View>
              </>
            );
          }}
        </RNCamera>

        <Modal
          transparent
          visible={this.state.saving}
          onRequestClose={() => this.setState({ saving: true })}
        >
          <View style={[globalStyles.container, { backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center" }]}>
            <View style={{ bottom: 0, width: "90%", alignSelf: "center", padding: 15, backgroundColor: colors.white, alignItems: 'center' }}>
              <Text style={globalStyles.h1Center}>Mohon tunggu ...</Text>
            </View>
          </View>
        </Modal>

      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: 'black',
  },
  preview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  capture: {
    flex: 0,
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 15,
    paddingHorizontal: 20,
    alignSelf: 'center',
    margin: 20,
  },
});

export default ScanKTP;
