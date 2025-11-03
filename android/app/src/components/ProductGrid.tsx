import React from 'react';
import { ScrollView, TouchableOpacity, Image, StyleSheet, Text, View, ImageSourcePropType, FlatList } from 'react-native';

// 🧩 Khai báo kiểu dữ liệu cho Product
type Product = {
  img: ImageSourcePropType;
  name: string;
  price: string;
};

// 🧱 Component con: ProductCard
const ProductCard = ({ img, name, price }: Product) => {
  return (
    <View style={styles.card}>
      <Image style={styles.image} source={img} />
      <View style={styles.cardBody}>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.price}>{price}đ</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Mua ngay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const Sanpham23pnv1a = () => {
  const products: Product[] = [
    { img: require('../assets/fashion/img_1.png'), name: 'Giày thể thao', price: '200.000' },
    { img: require('../assets/fashion/img_2.png'), name: 'Áo sơ mi', price: '180.000' },
    { img: require('../assets/fashion/img_3.png'), name: 'Quần jeans', price: '250.000' },
    { img: require('../assets/fashion/img_4.png'), name: 'Váy hoa', price: '300.000' },
    { img: require('../assets/fashion/img_5.png'), name: 'Túi xách', price: '350.000' },
    { img: require('../assets/fashion/img_1.png'), name: 'Áo thun trắng', price: '120.000' },
    { img: require('../assets/fashion/img_2.png'), name: 'Giày sandal', price: '400.000' },
    { img: require('../assets/fashion/img_3.png'), name: 'Áo khoác', price: '500.000' },
    { img: require('../assets/fashion/img_4.png'), name: 'Váy công sở', price: '450.000' },
  ];


   return (
      <FlatList
        data={products}
        keyExtractor={(item, index) => index}
        renderItem={({ item }) => (
          <ProductCard img={item.img} name={item.name} price={item.price} />
        )}
        numColumns={3}
        contentContainerStyle={styles.container}
        columnWrapperStyle={styles.row}
      />
    );
  };

  export default Sanpham23pnv1a;

  // 🎨 StyleSheet
  const styles = StyleSheet.create({
    container: {
      padding: 10,
      backgroundColor: 'pink',
    },
    row: {
      justifyContent: 'space-between',
      marginBottom: 15,
    },
    card: {
      flex: 1,
      backgroundColor: '#f8f9fa',
      borderRadius: 10,
      alignItems: 'center',
      padding: 5,
      marginHorizontal: 3,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 3,
      elevation: 2,
    },
    image: {
      width: '100%',
      height: 100,
      borderRadius: 8,
      marginBottom: 5,
    },
    title: {
      fontSize: 13,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    price: {
      fontSize: 12,
      color: '#444',
      marginBottom: 5,
    },
    button: {
      backgroundColor: '#ff4d6d',
      paddingVertical: 5,
      paddingHorizontal: 10,
      borderRadius: 6,
    },
    buttonText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 12,
    },
  });

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <View style={styles.grid}>
//         {products.map((item, index) => (
//           <ProductCard key={index} img={item.img} name={item.name} price={item.price} />
//         ))}
//       </View>
//     </ScrollView>
//   );
// };
//
// export default Sanpham23pnv1a;
//
// // 🎨 StyleSheet
// const styles = StyleSheet.create({
//   container: {
//     padding: 10,
//     backgroundColor: '#fff',
//   },
//   grid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },
//   card: {
//     width: '31%', // 3 sản phẩm mỗi hàng (với khoảng cách)
//     backgroundColor: '#f8f9fa',
//     borderRadius: 10,
//     marginBottom: 15,
//     alignItems: 'center',
//     padding: 5,
//     shadowColor: '#000',
//     shadowOpacity: 0.15,
//     shadowRadius: 3,
//     elevation: 2,
//   },
//   image: {
//     width: '100%',
//     height: 100,
//     borderRadius: 8,
//     marginBottom: 5,
//   },
//   title: {
//     fontSize: 13,
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },
//   price: {
//     fontSize: 12,
//     color: '#444',
//     marginBottom: 5,
//   },
//   button: {
//     backgroundColor: '#ff4d6d',
//     paddingVertical: 5,
//     paddingHorizontal: 10,
//     borderRadius: 6,
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 12,
//   },
// });

// // 🛍 Component cha: Sanpham23pnv1a
// const Sanpham23pnv1a = () => {
//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <ProductCard img={require('../assets/fashion/img_1.png')} name="Giày thể thao" price="200.000" />
//       <ProductCard img={require('../assets/fashion/img_2.png')} name="Áo sơ mi" price="180.000" />
//       <ProductCard img={require('../assets/fashion/img_3.png')} name="Quần jeans" price="250.000" />
//       <ProductCard img={require('../assets/fashion/img_4.png')} name="Giày thể thao" price="200.000" />
//       <ProductCard img={require('../assets/fashion/img_5.png')} name="Áo sơ mi" price="180.000" />
//       <ProductCard img={require('../assets/fashion/img.png')} name="Quần jeans" price="250.000" />
//       <ProductCard img={require('../assets/fashion/img_1.png')} name="Giày thể thao" price="200.000" />
//       <ProductCard img={require('../assets/fashion/img_2.png')} name="Áo sơ mi" price="180.000" />
//       <ProductCard img={require('../assets/fashion/img_3.png')} name="Quần jeans" price="250.000" />
//     </ScrollView>
//   );
// };
//
// export default Sanpham23pnv1a;
//
// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',       // Cho phép xuống hàng
//     justifyContent: 'space-between',
//     padding: 10,
//     backgroundColor: 'pink',
//   },
//   card: {
//     width: '31%',           // 3 sản phẩm mỗi hàng
//     backgroundColor: '#f8f9fa',
//     borderRadius: 10,
//     marginBottom: 15,
//     alignItems: 'center',
//     padding: 5,
//     shadowColor: '#000',
//     shadowOpacity: 0.15,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   image: {
//     width: '100%',
//     height: 100,
//     borderRadius: 8,
//     marginBottom: 5,
//   },
//   cardBody: {
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 13,
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },
//   price: {
//     fontSize: 12,
//     color: '#444',
//     marginBottom: 5,
//   },
//   button: {
//     backgroundColor: '#ff4d6d',
//     paddingVertical: 5,
//     paddingHorizontal: 10,
//     borderRadius: 6,
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 12,
//   },
// });


