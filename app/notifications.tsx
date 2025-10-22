import { Text, View } from 'react-native';

export default function NotificationsScreen(){
    return (
        <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
            <Text style={{ fontSize: 24, fontWeight: '700' }}>Notifications</Text>
            <Text style={{ marginTop: 8, color: '#666' }}>Configure push and email notifications.</Text>
        </View>
    );
}

