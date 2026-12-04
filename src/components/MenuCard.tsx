
// import {View, Text, StyleSheet, Pressable} from 'react-native';

// type MenuCardProps = {
//   name: string;
//   price: number;
//   details?: string;
//   onAdd: () => void;
// };

// export default function MenuCard({
//   name,
//   price,
//   details = "No details yet",
//   onAdd
// }: MenuCardProps) {

//   return (
//     <View style={styles.card}>
//       <Text style={styles.name}>{name}</Text>

//       <Text style={styles.price}>Rs. {price}</Text>

//       <Text style={styles.details}>{details}</Text>

//       <Pressable style={styles.button} onPress={onAdd}>
//         <Text style={styles.buttonText}>Add to order</Text>
//       </Pressable>
//     </View>
//   );
// }

// const styles = StyleSheet.create({

//   card: {

//     borderWidth: 1,
//     padding: 10,
//     marginBottom: 10,
//   },

//   name: {
//     fontWeight: 'bold',
//     fontSize: 18,
//   },

//   price: {
//     fontSize: 16,
//   },

//   details: {
//     fontSize: 14,
//   },

//   button: {
//     backgroundColor: 'lightblue',
//     padding: 10,
//     marginTop: 8,
//   },

//   buttonText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },

// });


//--------------------------------------------------------------------
import {View, Text, StyleSheet, Pressable} from 'react-native';

type MenuCardProps = {
  name: string;
  price: number;
  details?: string;
  onPress: () => void;
};

export default function MenuCard({
  name,
  price,
  details = "No details yet",
  onPress
}: MenuCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  price: {
    fontSize: 16,
  },
  details: {
    fontSize: 14,
  },
});