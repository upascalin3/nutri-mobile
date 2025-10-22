import { Text, View } from 'react-native';

export default function HelpScreen(){
    return (
        <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
            <Text style={{ fontSize: 24, fontWeight: '700' }}>Help & Support</Text>
            <Text style={{ marginTop: 8, color: '#666' }}>FAQs and contact support.</Text>
        </View>
    );
}

