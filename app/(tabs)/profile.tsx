import { Colors } from "@/constants/theme";
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter, type Href } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import { Animated, Dimensions, Easing, Pressable, Text, View } from "react-native";

type SettingsId = 'account' | 'notifications' | 'payment' | 'addresses' | 'privacy' | 'help' | 'logout';

const settingsRouteMap: Record<Exclude<SettingsId, 'logout'>, Href> = {
    account: '/account',
    notifications: '/notifications',
    payment: '/payment',
    addresses: '/addresses',
    privacy: '/privacy',
    help: '/help',
};

export default function ProfileScreen(){
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const screenWidth = Dimensions.get('window').width;
    const drawerWidth = Math.min(300, screenWidth * 0.8);
    const translateX = useRef(new Animated.Value(-drawerWidth)).current;

    const settings = useMemo(
        () => ([
            { id: 'account' as SettingsId, label: 'Account' },
            { id: 'notifications' as SettingsId, label: 'Notifications' },
            { id: 'payment' as SettingsId, label: 'Payment Methods' },
            { id: 'addresses' as SettingsId, label: 'Delivery Addresses' },
            { id: 'privacy' as SettingsId, label: 'Privacy & Security' },
            { id: 'help' as SettingsId, label: 'Help & Support' },
            { id: 'logout' as SettingsId, label: 'Log Out' },
        ]),
        []
    );

    const openDrawer = () => {
        setOpen(true);
        Animated.timing(translateX, {
            toValue: 0,
            duration: 250,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
        }).start();
    };

    const closeDrawer = () => {
        Animated.timing(translateX, {
            toValue: -drawerWidth,
            duration: 220,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: true,
        }).start(({ finished }) => {
            if (finished) setOpen(false);
        });
    };

    return(
        <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 24, fontWeight: '700' }}>Profile</Text>
                <Pressable onPress={openDrawer} style={{ padding: 8, borderRadius: 8 }}>
                    <MaterialIcons name="menu" size={28} color={Colors.light.tint} />
                </Pressable>
            </View>

            {open && (
                <Pressable onPress={closeDrawer} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.25)' }} />
            )}

            <Animated.View
                style={{ 
                    position: 'absolute', 
                    top: 0, 
                    bottom: 0, 
                    left: 0, 
                    width: drawerWidth, 
                    backgroundColor: '#fff', 
                    paddingTop: 60, 
                    paddingHorizontal: 20, 
                    transform: [{ translateX }], 
                    shadowColor: '#000', 
                    shadowOpacity: 0.3, 
                    shadowRadius: 16, 
                    elevation: 8 
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
                    <Text style={{ fontSize: 24, fontWeight: '700', color: '#1a1a1a' }}>Menu</Text>
                    <Pressable onPress={closeDrawer} style={{ padding: 8, borderRadius: 8 }}>
                        <MaterialIcons name="close" size={24} color="#666" />
                    </Pressable>
                </View>
                
                {settings.map((s) => (
                    <Pressable
                        key={s.id}
                        onPress={() => {
                            const id = s.id as SettingsId;
                            closeDrawer();
                            if (id === 'logout') {
                                try {
                                    // Clear simple session and navigate to login
                                    // Using web localStorage in this demo
                                    // In a production RN app, consider AsyncStorage
                                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                    (global as any)?.localStorage?.removeItem('currentUser');
                                } catch {}
                                // Navigate to auth login
                                router.push('/auth/login');
                                return;
                            }
                            const path = settingsRouteMap[id];
                            if (path) {
                                router.push(path);
                            }
                        }}
                        style={{ 
                            flexDirection: 'row', 
                            alignItems: 'center', 
                            paddingVertical: 16, 
                            paddingHorizontal: 12, 
                            borderRadius: 12, 
                            marginBottom: 8,
                            backgroundColor: s.id === 'logout' ? '#ffebee' : 'transparent'
                        }}
                    >
                        <MaterialIcons 
                            name={
                                s.id === 'account' ? 'person' :
                                s.id === 'notifications' ? 'notifications' :
                                s.id === 'payment' ? 'payment' :
                                s.id === 'addresses' ? 'location-on' :
                                s.id === 'privacy' ? 'security' :
                                s.id === 'help' ? 'help' :
                                'logout'
                            } 
                            size={24} 
                            color={s.id === 'logout' ? '#d32f2f' : Colors.light.tint} 
                            style={{ marginRight: 16 }}
                        />
                        <Text style={{ 
                            fontSize: 16, 
                            fontWeight: '600',
                            color: s.id === 'logout' ? '#d32f2f' : '#1a1a1a'
                        }}>
                            {s.label}
                        </Text>
                    </Pressable>
                ))}
            </Animated.View>
        </View>
    )
}