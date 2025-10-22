import { Text, View } from 'react-native';

export default function PrivacyScreen(){
    return (
        <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
            <Text style={{ fontSize: 24, fontWeight: '700' }}>Privacy & Security</Text>
            <Text style={{ marginTop: 8, color: '#666' }}>Control your privacy and security settings.</Text>
        </View>
    );
}

