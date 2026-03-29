import React from 'react'
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const create = () => {
    return (
        <SafeAreaView>
            <Text className='text-red-500 text-center'>createScreen</Text>
        </SafeAreaView>
    )
}

export default create