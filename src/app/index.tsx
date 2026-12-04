import {View, Text, FlatList, StyleSheet} from 'react-native';
import MenuCard from '@/components/MenuCard';
type MenuItem = {
  id: string;
  name: string;
  price: number;
  details?: string;
};
export default function Index(){
  const arr: MenuItem[] = [
    {id: "1", name: "Samosas", price: 30, details: "Fried, served with chutney"},
    {id: "2", name: "Cold Drinks", price: 80, details: "Chilled soft drinks"},
    {id: "3", name: "Chocolate Biscuits", price: 40},
    {id: "4", name: "Chicken Sandwich", price: 120, details: "Fresh chicken filling"},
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
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
          />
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
  LIC:{
    fontSize: 16
  },
})