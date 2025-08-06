import { StyleSheet, Text, View, SafeAreaView, TextInput, TouchableOpacity, Switch } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/core';
import { createNewBucketItem } from '../services/DbService'

const CreateScreen = () => {
    const navigation:any = useNavigation();

    const [title, setTitle] = useState('')
    const [priority, setPriority] = useState(false)
    const [due, setDue] = useState('')
    const [description, setDescription] = useState('')
    const handleCreation = async () => {
        //pass all out data to the function
        //you can add a preloader to show success 
        //TODO: add validation all fields have been entered / disable button if fields are not added 
        const items = {title, priority, due, description, isCompleted: false}
        const success = await createNewBucketItem(items)
        if (success) {
            navigation.goBack() //if it was successful it should redirect/ go back home
            //optional - senddata to the previous screen
        } else {
            //TO DO: validation on why
        }
    }
      const formIsValid = title.trim() !== '' && due.trim() !== '' && description.trim() !== '';

  return (
    <SafeAreaView >
        <View style={styles.container}>

            <TextInput
                style={styles.inputField}
                placeholder="Bucket List Title"
                onChangeText={newText => setTitle(newText)}
                defaultValue={title}
            />

            <TextInput
                style={styles.inputField}
                placeholder="When do you want it done?"
                onChangeText={newText => setDue(newText)}
                defaultValue={due}
            />      

            <TextInput
                multiline
                numberOfLines={4}
                style={styles.inputField}
                placeholder="Description of bucket list"
                onChangeText={newText => setDescription(newText)}
                defaultValue={description}  
            />

            <View style={styles.switch}>
                <Switch
                    trackColor={{false: 'black', true: 'green'}}
                    thumbColor={priority ? 'yellow' : 'white'}
                    ios_backgroundColor="#3e3e3e"
                    onValueChange={(toggle) => setPriority(toggle)}
                    value={priority}
                />
                <Text>Priority?</Text>
            </View>

           <TouchableOpacity 
          style={[styles.button, !formIsValid && styles.buttonDisabled]}
      onPress={handleCreation}
      disabled={!formIsValid}
    >
      <Text style={styles.buttonText}>Create Bucket List Item</Text>
</TouchableOpacity>

        
        </View>  
    </SafeAreaView>
  )
}

export default CreateScreen

const styles = StyleSheet.create({
    container: {
        padding: 20
    },
    inputField: {
        borderWidth: 2,
        borderColor: 'black',
        marginTop: 15,
        padding: 10
    },
    button: {
        backgroundColor: "green",
        textAlign: 'center',
        padding: 15,
        marginTop: 30
    },
    buttonText: {
        textAlign: 'center',
        color: 'white'
    },
    switch: {
        marginTop: 15,
        display: 'flex',    
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 10,
    },
    buttonDisabled: {
  backgroundColor: 'gray',
  opacity: 0.6,
}
})