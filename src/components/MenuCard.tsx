import {View, Text, StyleSheet } from 'react-native';
type MenuCardProps = {
    name:string;
    price:number;
    details?: string
}
export default function MenuCard({name,price,details = "No details yet"}:MenuCardProps){
    return(
        <View style = {styles.container}>
            <Text style = {styles.name}>{name}</Text>
            <Text style = {styles.price}>Rs. {price}</Text>
            <Text style = {styles.details}>{details}</Text>
            
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        padding: 10,
        marginBottom: 10,
        borderWidth: 1,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    price: {
        fontSize: 16
    },
    details: {
        fontSize: 14
    },
})