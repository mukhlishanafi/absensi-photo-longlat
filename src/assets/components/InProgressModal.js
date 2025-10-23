import React from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {normalize} from 'react-native-elements';

import {globalText} from '../globalStyles';
import colors from '../constants/colors';
import {width} from '../constants/constants';

const InProgressModal = ({visible, onClose, feature}) => {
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
              <Ionicons
                name="md-construct"
                size={normalize(80)}
                color={colors.white}
              />
            </View>
            <Text style={styles.modalText}>
              Mohon Maaf, fitur{'\n'}
              <Text style={globalText.headerTextBlue}> {feature} </Text>
              {'\n'}sedang dalam pengembangan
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

export default InProgressModal;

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
  modalText: {
    ...globalText.headerText,
    textAlign: 'center',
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
