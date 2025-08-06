import { Button, StyleSheet, Text, View, Alert } from 'react-native'
import React from 'react'
import { updateBucketItem, deleteBucketItem } from '../services/DbService';
import { useRoute, useNavigation } from '@react-navigation/native';



const DetailsScreen = () => {
 const route = useRoute();
  const navigation = useNavigation();
  const { id, title, description, due, priority, isCompleted } = route.params; // data passed from list

  const handleMarkCompleted = async () => {
    const success = await updateBucketItem(id, { isCompleted: true });
    if (success) {
      alert("Item marked as completed ✅");
      navigation.goBack();
    }
  };  
   const handleDelete = async () => {
    const success = await deleteBucketItem(id);
    if (success) {
      Alert.alert("🗑 Deleted", "Item deleted successfully");
      navigation.goBack();
    }
  };
  

  return (
    
    <View style={styles.container}>
      <Text style={{ fontSize: 24, textDecorationLine: isCompleted ? 'line-through' : 'none' }}>
        {title}
      </Text>
      {/* <Text style={{fontSize: 24}}>Bucket List Title Here</Text> */}
      <Text>Description Here</Text>
      <Text>Due date: Tomorrow?</Text>
      <Text>Priority: {priority ? "Yes" : "No"}</Text>

      <Button
        title='mark completed / already done'
        color="red"
        onPress={handleMarkCompleted}
        disabled={isCompleted}
        // disabled={false}
      />
         <Button
        title="Delete Item"
        color="black"
        onPress={handleDelete}
      />
    </View>
  )
}

export default DetailsScreen

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 15,
        marginTop: 20,
    }
})