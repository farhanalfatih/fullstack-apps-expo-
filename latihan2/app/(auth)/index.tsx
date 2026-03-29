import { Link } from 'expo-router'
import React from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const LoginScreen = () => {
  return (
    <SafeAreaView  className='flex-1 justify-center px-8 bg-background'>
      {/* logo */}
      <View className='items-center'>
        <Text className="text-4xl font-bold text-active">
            halllo 
        </Text>
        <Text className="text-gray-500 mt-2">
             welcome back
        </Text>
      </View>
      {/* form */}
      <View className='mt-5'>
        <TextInput placeholder='Email' className='bg-gray-200 px-4 rounded-xl mb-4'/>
        <TextInput placeholder='password' secureTextEntry className='bg-gray-200 px-4 rounded-xl mb-4'/>
        <TouchableOpacity className='bg-active p-4 rounded-xl items-center mb-6'>
            <Text className='text-white font-semibold text-base'>login</Text>
        </TouchableOpacity>
      </View>
      {/* footer */}
      <View className='items-center mt-5 mb-10 flex-row justify-center'>
        <Text className='text-gray-600 text-md'> Don't have an account? <Link className='text-active font-semibold' href="/(auth)/register" >register</Link></Text>
      </View>
    </SafeAreaView>
  )
}

export default LoginScreen