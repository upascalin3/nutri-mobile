import { useCart } from '@/app/_layout';
import { Colors } from '@/constants/theme';
import { FlatList, Pressable, Text, View } from 'react-native';

export default function CartScreen(){
    const { items, updateQuantity, remove } = useCart();

    const total = items.reduce((sum, it) => sum + it.price * it.quantity, 0);

    return (
        <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
            <Text style={{ fontSize: 24, fontWeight: '700' }}>Your Cart</Text>
            <FlatList
                style={{ marginTop: 16 }}
                data={items}
                keyExtractor={(item, index) => `${item.name}-${index}`}
                ListEmptyComponent={<Text style={{ color: '#666' }}>No items yet.</Text>}
                renderItem={({ item }) => (
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontWeight: '600' }}>{item.name}</Text>
                            <Text style={{ color: '#666', marginTop: 4 }}>${item.price.toFixed(2)}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Pressable onPress={() => updateQuantity(item.name, Math.max(1, item.quantity - 1))} style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: '#f2f2f2', alignItems: 'center', justifyContent: 'center' }}>
                                <Text>-</Text>
                            </Pressable>
                            <Text style={{ marginHorizontal: 12, fontWeight: '700' }}>{item.quantity}</Text>
                            <Pressable onPress={() => updateQuantity(item.name, item.quantity + 1)} style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: Colors.light.tint, alignItems: 'center', justifyContent: 'center' }}>
                                <Text style={{ color: '#fff' }}>+</Text>
                            </Pressable>
                        </View>
                        <Text style={{ width: 80, textAlign: 'right', fontWeight: '600' }}>${(item.price * item.quantity).toFixed(2)}</Text>
                        <Pressable onPress={() => remove(item.name)} style={{ marginLeft: 12 }}>
                            <Text style={{ color: '#ff3b30' }}>Remove</Text>
                        </Pressable>
                    </View>
                )}
            />
            <View style={{ marginTop: 12, flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 18, fontWeight: '700' }}>Total</Text>
                <Text style={{ fontSize: 18, fontWeight: '700' }}>${total.toFixed(2)}</Text>
            </View>
        </View>
    );
}

