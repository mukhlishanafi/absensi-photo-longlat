import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

class Maintenance extends React.PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            loading: false,
            refreshing: false,
        }
    }

    render() {
        return (
            <View style={styles.container}>
                <Text>Maintenance Screen</Text>
            </View>
        )
    }

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default Maintenance;
