import { Text, View } from 'react-native';

export default function PaymentMethodsScreen(){
    return (
        <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
            <Text style={{ fontSize: 24, fontWeight: '700' }}>Payment Methods</Text>
            <Text style={{ marginTop: 8, color: '#666' }}>Add or remove cards and wallets.</Text>
        </View>
    );
}

