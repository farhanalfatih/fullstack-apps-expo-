import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Fontisto from '@expo/vector-icons/Fontisto';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import "../global.css";

interface typeData {
    id: string;
    username: string;
    avatar: string;
    image: string;
    caption: string;
}

const ListPost = ({ item }: { item: typeData }) => {
    return (
        <SafeAreaView className='mb-4'>
            {/* post hider */}
            <View className='flex-row items-center px-4 mb-2'>
                <Image source={{ uri: item.avatar }} className='w-10 h-10 rounded-full' />
                <Text className="ml-3 font-semibold">{item.username}</Text>
            </View>
            {/* post img */}
            <Image className='w-full h-96 rounded-xl' resizeMode='cover' source={{ uri: item.image }} />
            <View className=' flex-row justify-between'>
                <View className=' flex-row mt-5 ml-5' >
                    <Fontisto name="like" size={18} color="black" />
                    <FontAwesome className=' flex ml-8' name="comment" size={18} color="black" />
                </View>
                <View className=' flex-row mt-5 ml-5 m-5 text-white' >
                    <Feather name="save" className=' flex ml-8' size={18} color="black" />
                </View>
            </View>
            <View>
                <View className='flex-row gap-15 ml-5'>
                    <Text className='text-gray-700 font-semibold'>{item.username} </Text>
                    <Text>{item.caption}</Text>
                </View>
            </View>
        </SafeAreaView>
    )
}

export default ListPost