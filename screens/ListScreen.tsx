import { 
  Pressable,        // Touchable component with visual feedback
  SafeAreaView,     // Ensures UI is within safe device bounds
  StyleSheet, 
  Text, 
  TouchableOpacity, // Clickable list items
  View, 
  FlatList          // Optimized scrollable list for large datasets
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { AntDesign } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { getMyBucketList } from '../services/DbService'; // Firestore function to fetch bucket list

const ListScreen = () => {
  // Hook to allow navigation between screens
  const navigation: any = useNavigation();

  // State to store items fetched from Firestore
  const [bucketItems, setBucketItems] = useState([]);

  // Navigate to "Add" screen
  const goToAdd = () => { navigation.navigate("Add") }

  // Runs once when the component mounts (empty dependency array [])
  useEffect(
    React.useCallback(() => {
    //do something when the screen is focused
    handleGettingOfData()

    return () => {
        // do something when the screen is unfocused
        //useful for cleanuo functions
        //do nothing 
    };
  }, [])
);

  // Function to fetch items from Firestore and store in state
  const handleGettingOfData = async () => {
    const allData = await getMyBucketList(); // Call Firestore
    setBucketItems(allData); // Store results in state so UI updates
  }

  // Function that tells FlatList how to render each item
const renderItem = ({ item }) => (
  <TouchableOpacity 
    style={styles.card} 
    onPress={() => navigation.navigate("Details", item)} // Pass the whole item object
  >
    {/* Title text with strikethrough if completed */}
    <Text style={{ textDecorationLine: item.isCompleted ? 'line-through' : 'none' }}>
      {item.title}
    </Text>

    {/* Only show star icon if item.priority is true */}
    {item.priority ? <AntDesign name="star" size={24} color="orange" /> : null}
  </TouchableOpacity>
);

  return (
    //OPTIONAL - DRAG to reload our data options
    <SafeAreaView>
      <View style={styles.container}>

        <Pressable style={styles.addButton} onPress={goToAdd}>
          <Text style={styles.addButtonText}>Add</Text>
          <Entypo name="bucket" size={16} color="green" />
        </Pressable>

        {/* If we have items, show FlatList; else show "No Items Found" */}
        {bucketItems.length > 0 ? (
          <FlatList
            data={bucketItems} // List data
            keyExtractor={(item) => item.id || Math.random().toString()} // Unique key for each item
            renderItem={renderItem} // How each item is displayed
            showsVerticalScrollIndicator={false} // Hide scroll bar
          />
        ) : (
          <Text>No Items Found Yet</Text>
        )}
      </View>
    </SafeAreaView>
  );
}

export default ListScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  card: {
    width: '100%',
    backgroundColor: 'white',
    padding: 15,
    display: 'flex',
    flexDirection: 'row',       // Text and icon in a row
    alignItems: 'center',       // Vertically center content
    justifyContent: 'space-between', // Space between title and icon
    marginBottom: 10
  },
  addButton: {
    backgroundColor: 'white',
    borderColor: 'green',
    borderWidth: 2,
    padding: 10,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5
  },
  addButtonText: {
    textAlign: 'center',
    color: 'green',
    fontWeight: 'bold'
  }
});
