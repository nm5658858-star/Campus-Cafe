import {View, Text, FlatList, StyleSheet, Pressable} from 'react-native';
import {useState} from 'react';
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
    {id: "2", name: "Cold Drinks", price: 80, details: "Chilled soft drinks & Coffee"},
    {id: "3", name: "Chocolate Biscuits", price: 40},
    {id: "4", name: "Chicken Sandwich", price: 120, details: "Fresh chicken filling"},
    {id: "5", name: "French Fries", price: 100},
  ];

  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAdd = (price: number) => {
    setCount(count + 1);
    setTotal(total + price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  return(
    <View style={styles.container}>
      <Text style={styles.title}>My Canteen Cafe</Text>
      <Text style={styles.lengthness}>{arr.length} items on the menu</Text>
      <FlatList
        style={styles.list}
        data={arr}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAdd(item.price)}
          />
        )}
        ListEmptyComponent={<Text style={styles.LIC}>No items found</Text>}
      />
      <Text style={styles.order}>Items: {count}</Text>
      <Text style={styles.total}>Total: Rs. {total}</Text>
      <Pressable style={styles.clearButton} onPress={handleClear}>
        <Text style={styles.clearButtonText}>Clear Order</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  lengthness: {
    fontSize: 16
  },
  list: {
    flex: 1,
  },
  LIC: {
    fontSize: 16
  },
  order: {
    fontSize: 16,
    marginTop: 10
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
    marginBottom: 10,
  },
  clearButton: {
    backgroundColor: 'lightblue',
    padding: 10,
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
//--------------------------------------------
//---------------------------------------------------------------


// import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
// import { useState } from 'react';
// import MenuCard from '@/components/MenuCard';

// type MenuItem = {
//   id: string;
//   name: string;
//   price: number;
//   details?: string;
// };

// export default function Index() {
//   const arr: MenuItem[] = [
//     {
//       id: "1",
//       name: "Samosas",
//       price: 30,
//       details: "Fried, served with chutney",
//     },
//     {
//       id: "2",
//       name: "Cold Drinks",
//       price: 80,
//       details: "Chilled soft drinks",
//     },
//     {
//       id: "3",
//       name: "Chocolate Biscuits",
//       price: 40,
//     },
//     {
//       id: "4",
//       name: "Chicken Sandwich",
//       price: 120,
//       details: "Fresh chicken filling",
//     },
//     {
//       id: "5",
//       name: "French Fries",
//       price: 100,
//     },
//   ];

//   const [order, setOrder] = useState<MenuItem[]>([]);

//   const addToOrder = (item: MenuItem) => {
//     setOrder([...order, item]);
//   };

//   const total = order.reduce(
//     (sum, item) => sum + item.price,
//     0
//   );

//   return (
//     <View style={styles.container}>

//       <Text style={styles.title}>My Canteen Cafe</Text>

//       <Text style={styles.lengthness}>
//         {arr.length} items on the menu
//       </Text>

//       <Text style={styles.order}>
//         Order: {order.length} items
//       </Text>

//       <Text style={styles.total}>
//         Total: Rs. {total}
//       </Text>

//       <Pressable
//         style={styles.clearButton}
//         onPress={() => setOrder([])}
//       >
//         <Text style={styles.clearButtonText}>
//           Clear Order
//         </Text>
//       </Pressable>

//       <FlatList
//         data={arr}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <MenuCard
//             name={item.name}
//             price={item.price}
//             details={item.details}
//             onAdd={() => addToOrder(item)}
//           />
//         )}
//         ListEmptyComponent={
//           <Text style={styles.LIC}>
//             No items found
//           </Text>
//         }
//       />

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//   flex: 1,
//   padding: 20,
// },

//   title: {
//     fontSize: 20,
//     fontWeight: 'bold',
//   },

//   lengthness: {
//     fontSize: 16,
//   },

//   order: {
//     fontSize: 16,
//     marginTop: 5,
//     marginBottom: 5,
//   },

//   total: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 5,
//     marginBottom: 10,
//   },

//   clearButton: {
//     backgroundColor: 'lightblue',
//     padding: 10,
//     marginBottom: 10,
//   },

//   clearButtonText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },

//   LIC: {
//     fontSize: 16,
//   },
// });