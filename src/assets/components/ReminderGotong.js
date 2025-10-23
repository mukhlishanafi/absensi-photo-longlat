import React from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {normalize} from 'react-native-elements';

import colors from '../constants/colors';
import {globalText} from '../globalStyles';
import {width} from '../constants/constants';

const ReminderGotong = ({visible, onClose}) => {
  return (
    <Modal
      animationType="none"
      visible={visible}
      onRequestClose={onClose}
      transparent={true}>
      <TouchableOpacity style={styles.modalBackground} onPress={onClose}>
        <TouchableWithoutFeedback>
          <View style={styles.modalContainer}>
            <View style={styles.iconBackground}>
              <MaterialCommunityIcons
                name="timer"
                size={normalize(72)}
                color={colors.white}
              />
            </View>
            <Text style={styles.modalHeaderText}>Peringatan</Text>
            <Text style={styles.modalText}>
              Jangan lupa upload foto Gotong Royong{' '}
              <Text style={styles.modalBoldText}>sekali lagi</Text>, selesai
              melakukan Gotong Royong!
            </Text>
            <TouchableOpacity style={styles.modalButton} onPress={onClose}>
              <Text style={styles.modalButtonText}>Oke</Text>
            </TouchableOpacity>
          </View>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
    </Modal>
  );
};

export default ReminderGotong;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modalContainer: {
    backgroundColor: colors.white,
    alignItems: 'center',
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 4,
  },
  imageContainer: {
    width: 120,
    height: 120,
    backgroundColor: 'transparent',
    borderRadius: 8,
    overflow: 'hidden',
  },
  iconBackground: {
    width: 120,
    height: 120,
    padding: 16,
    marginVertical: 8,
    backgroundColor: colors.blue1,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalHeaderText: {
    ...globalText.headerText,
    textAlign: 'center',
    marginTop: 8,
  },
  modalText: {
    ...globalText.regularText,
    marginVertical: 8,
    lineHeight: 24,
  },
  modalBoldText: {
    ...globalText.regularTextBlue,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  modalButton: {
    alignSelf: 'flex-end',
    width: width * 0.2,
    marginRight: 8,
    marginTop: 8,
    padding: 8,
    borderRadius: 8,
    backgroundColor: colors.blue1,
  },
  modalButtonText: {
    ...globalText.headerTextWhite,
    textAlign: 'center',
  },
});
