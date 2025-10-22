import { Text, View } from 'react-native';

export default function AccountScreen(){
    return (
        <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
            <Text style={{ fontSize: 24, fontWeight: '700' }}>Account</Text>
            <Text style={{ marginTop: 8, color: '#666' }}>Manage your profile details.</Text>
        </View>
    );
}

