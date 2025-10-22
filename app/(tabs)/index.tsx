import { useCart } from "@/app/_layout";
import { Colors } from "@/constants/theme";
import { useMemo } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";

export default function HomeScreen(){
    const featured = useMemo(() => ([
        { id: '1', name: 'Fresh Orange Juice', price: 4.99, image: require('../../assets/images/image1.jpeg') },
        { id: '2', name: 'Vegan Salad Bowl', price: 7.49, image: require('../../assets/images/image1.jpeg') },
        { id: '3', name: 'Grilled Chicken Wrap', price: 6.99, image: require('../../assets/images/image1.jpeg') },
    ]), []);

    const popular = useMemo(() => ([
        { id: '4', name: 'Protein Smoothie', price: 5.99, image: require('../../assets/images/image1.jpeg') },
        { id: '5', name: 'Avocado Toast', price: 3.99, image: require('../../assets/images/image1.jpeg') },
        { id: '6', name: 'Fruit Parfait', price: 4.49, image: require('../../assets/images/image1.jpeg') },
        { id: '7', name: 'Quinoa Bowl', price: 8.99, image: require('../../assets/images/image1.jpeg') },
    ]), []);

    const { add } = useCart();
    const addToCart = (item: { name: string; price: number }) => add(item);

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} contentContainerStyle={{ paddingBottom: 24 }}>
            <View style={{ paddingHorizontal: 16, paddingTop: 24 }}>
                <Text style={{ fontSize: 28, fontWeight: '700', color: '#111' }}>Delicious, Fast, Healthy</Text>
                <Text style={{ marginTop: 6, color: '#666' }}>Fuel your day with fresh meals and drinks.</Text>

                <View style={{ marginTop: 16, backgroundColor: '#FFF5EB', borderRadius: 16, padding: 16 }}>
                    <Text style={{ color: Colors.light.tint, fontWeight: '700' }}>Trending</Text>
                    <Text style={{ marginTop: 6, fontSize: 18, fontWeight: '600' }}>Free delivery on orders over $20</Text>
                </View>

                <Text style={{ marginTop: 24, fontSize: 20, fontWeight: '700' }}>Featured</Text>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 12, paddingTop: 8 }}>
                {featured.map((item) => (
                    <View key={item.id} style={{ width: 200, marginHorizontal: 4, backgroundColor: '#fff', borderRadius: 16, padding: 12, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, elevation: 2 }}>
                        <Image source={item.image} style={{ width: '100%', height: 120, borderRadius: 12 }} resizeMode="cover" />
                        <Text style={{ marginTop: 10, fontSize: 16, fontWeight: '700' }}>{item.name}</Text>
                        <Text style={{ marginTop: 4, color: '#666' }}>${item.price.toFixed(2)}</Text>
                        <Pressable onPress={() => addToCart(item)} style={{ marginTop: 10, backgroundColor: Colors.light.tint, paddingVertical: 10, borderRadius: 12, alignItems: 'center' }}>
                            <Text style={{ color: '#fff', fontWeight: '700' }}>Add to Cart</Text>
                        </Pressable>
                    </View>
                ))}
            </ScrollView>

            <View style={{ paddingHorizontal: 16, marginTop: 24 }}>
                <Text style={{ fontSize: 20, fontWeight: '700' }}>Popular</Text>
            </View>

            <View style={{ paddingHorizontal: 12, marginTop: 8 }}>
                {popular.map((item) => (
                    <View key={item.id} style={{ flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, padding: 12, alignItems: 'center', marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 1 }}>
                        <Image source={item.image} style={{ width: 64, height: 64, borderRadius: 12 }} />
                        <View style={{ flex: 1, marginLeft: 12 }}>
                            <Text style={{ fontSize: 16, fontWeight: '700' }}>{item.name}</Text>
                            <Text style={{ marginTop: 4, color: '#666' }}>${item.price.toFixed(2)}</Text>
                        </View>
                        <Pressable onPress={() => addToCart(item)} style={{ backgroundColor: Colors.light.tint, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10 }}>
                            <Text style={{ color: '#fff', fontWeight: '700' }}>Add</Text>
                        </Pressable>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}