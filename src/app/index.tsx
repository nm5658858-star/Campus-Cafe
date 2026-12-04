import {View, Text, FlatList, StyleSheet} from 'react-native';
type MenuItem = {
  id: string;
  name: string;
  price: number;
};
export default function Index(){
  const arr: MenuItem[] = [
  {id: "1", name: "Samosas", price: 30},
  {id: "2", name: "Cold Drinks", price: 80},
  {id: "3", name: "Chocolate Biscuits", price: 50},
  {id: "4", name: "Chicken Sandwich", price: 120},
  {id: "5", name: "French Fries", price: 100},
];
  return(
    <View style = {styles.container}>
      <Text style = {styles.title}>My Canteen Cafe</Text>
      <Text style = {styles.lengthness}>{arr.length} items on the menu</Text>
      <FlatList
        data = {arr}
        keyExtractor = {(item) => item.id}
        renderItem = {({item}) => (
          <Text style = {styles.ri}>{item.name} - Rs.{item.price}</Text>
        )}
        ListEmptyComponent={<Text style = {styles.LIC}>No items found</Text>}
      />
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 20, fontWeight: 'bold'
  },
  lengthness: {
    fontSize: 16
  },
  ri: {
    fontSize: 16
  },
  LIC:{
    fontSize: 16
  },
})