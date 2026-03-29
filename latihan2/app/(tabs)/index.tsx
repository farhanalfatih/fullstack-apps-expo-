import ListPost from '@/components/listPost';
import Ionicons from '@expo/vector-icons/Ionicons';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavbarStore } from "@/store/useNavbarStore";
import Header from "@/components/Header";


const index = () => {
  const {
    lastScrollY,
    setLastScrollY,
    setHeader,
    setTabBar,
  } = useNavbarStore();
  const data = [
    {
      id: "1",
      username: "farhan_dev",
      avatar: "https://i.pravatar.cc/150?img=1",
      image: "https://picsum.photos/500/300?random=1",
      caption: "Lagi belajar bikin website, seru juga 😄"
    },
    {
      id: "2",
      username: "rizky_code",
      avatar: "https://i.pravatar.cc/150?img=2",
      image: "https://picsum.photos/500/300?random=2",
      caption: "Ngoding malam hari emang paling fokus 🔥"
    },
    {
      id: " 3",
      username: "siti_ui",
      avatar: "https://i.pravatar.cc/150?img=3",
      image: "https://picsum.photos/500/300?random=3",
      caption: "Design UI hari ini, simple tapi clean ✨"
    },
    {
      id: "4",
      username: "andika_js",
      avatar: "https://i.pravatar.cc/150?img=4",
      image: "https://picsum.photos/500/300?random=4",
      caption: "Belajar JavaScript dasar dulu 💻"
    },
    {
      id: " 5",
      username: "nina_dev",
      avatar: "https://i.pravatar.cc/150?img=5",
      image: "https://picsum.photos/500/300?random=5",
      caption: "Deploy project pertama, akhirnya selesai 🎉"
    },
    {
      id: "6",
      username: "budi_backend",
      avatar: "https://i.pravatar.cc/150?img=6",
      image: "https://picsum.photos/500/300?random=6",
      caption: "API sudah jalan, tinggal frontend 🚀"
    },
    {
      id: "7",
      username: "dina_css",
      avatar: "https://i.pravatar.cc/150?img=7",
      image: "https://picsum.photos/500/300?random=7",
      caption: "Ngulik Tailwind CSS biar makin cepat styling 🎨"
    },
    {
      id: "8",
      username: "rafi_fullstack",
      avatar: "https://i.pravatar.cc/150?img=8",
      image: "https://picsum.photos/500/300?random=8",
      caption: "Fullstack dev itu capek tapi worth it 💪"
    },
    {
      id: "9",
      username: "alya_design",
      avatar: "https://i.pravatar.cc/150?img=9",
      image: "https://picsum.photos/500/300?random=9",
      caption: "Inspirasi design dari Dribbble hari ini 🌈"
    },
    {
      id: "10",
      username: "zaki_startup",
      avatar: "https://i.pravatar.cc/150?img=10",
      image: "https://picsum.photos/500/300?random=10",
      caption: "Mulai bangun startup kecil-kecilan 🚀"
    }
  ];
  const handleScroll = (event: any) => {
    const currentY = event.nativeEvent.contentOffset.y;

    if (currentY > lastScrollY + 5) {
      // scroll bawah
      setHeader(false);
      setTabBar(false);
    } else if (currentY < lastScrollY - 5) {
      // scroll atas
      setHeader(true);
      setTabBar(true);
    }

    setLastScrollY(currentY);
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>

      <Header />

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingTop: 90, // space header
          paddingBottom: 120,
        }}
        renderItem={({ item }) => <ListPost item={item} />}
      />

    </SafeAreaView>
  )
}

export default index
