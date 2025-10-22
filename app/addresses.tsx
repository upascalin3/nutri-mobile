import { Text, View } from 'react-native';

export default function AddressesScreen(){
    return (
        <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
            <Text style={{ fontSize: 24, fontWeight: '700' }}>Delivery Addresses</Text>
            <Text style={{ marginTop: 8, color: '#666' }}>Manage your saved addresses.</Text>
        </View>
    );
}

