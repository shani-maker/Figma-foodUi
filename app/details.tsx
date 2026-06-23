import { View, Text, SafeAreaView, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router'; // <- useRouter add karo
import popularData from '@/assets/data/popularData';
import { Colors } from '@/assets/Colors';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import Home from './(tabs)/Home';


export default function Details() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const item = popularData.find(p => p.id === id);

  if (!item) return <Text>Loading...</Text>;
   

  return(
    <View style={styles.container}>
      
      {/*Header*/}
      <SafeAreaView>
        <View style={styles.headerWrapper}>
          <TouchableOpacity onPress={() => router.back()}> {/* <- ab kaam karega */}
            <View style={styles.headerLeft}>
              <Feather name="chevron-left" size={20} color={Colors.textDark} /> 
            </View>
          </TouchableOpacity>
          <View style={styles.headerRight}>
            <MaterialCommunityIcons name="star" size={20} color={Colors.white} />
          </View>
        </View>
      </SafeAreaView>

      {/* Titles*/}
      <View style={styles.titlesWrapper}>
        {/* Title ab dynamic ho gaya */}
        <Text style={styles.title}>{item.title}</Text>
        {/* <Text style={styles.weight}>Weight {item.weight}</Text */}
        
  <Text style={styles.title}>{item.PizzaTitle}</Text>
  <Text style={styles.Weight}>Weight 540g</Text> 

  {/* Price */}
  <View style={styles.priceWrapper}>
    <Text style={styles.PriceText}>$5.99</Text>
    
    <View style={styles.imageWrapper}>
    <Image source={require('../assets/images/pizza1.png')}/>
    
    </View>
  
</View>



<View style={styles.rowWrapper}>
  </View>

{/* Info Section - Size, Crust, Delivery */}
<View style={styles.infoWrapper}>
  <View style={styles.infoItem}>
    <Text style={styles.infoLabel}>Size</Text>
    <Text style={styles.infoValue}>Medium 14"</Text>
  </View>
  
  <View style={styles.infoItem}>
    <Text style={styles.infoLabel}>Crust</Text>
    <Text style={styles.infoValue}>Thin Crust</Text>
  </View>
  
  <View style={styles.infoItem}>
    <Text style={styles.infoLabel}>Delivery in</Text>
    <Text style={styles.infoValue}>30 min</Text>
  </View>
</View>


{/* Ingredients */}
<View style={styles.ingredientsContainer}>
  <Text style={styles.ingredientsTitle}>Ingredients</Text>
  
  <View style={styles.ingredientsWrapper}>
    <View style={styles.ingredientBox}>
      <Image source={require('../assets/images/ham.png')} style={styles.ingredientImage} />
    </View>
    
    <View style={styles.ingredientBox}>
      <Image source={require('../assets/images/tomato.png')} style={styles.ingredientImage} />
    </View>
    
    <View style={styles.ingredientBox}>
      <Image source={require('../assets/images/cheese.png')} style={styles.ingredientImage} />
    </View>
    
    <View style={styles.ingredientBox}>
      <Image source={require('../assets/images/garlic.png')} style={styles.ingredientImage} />
    </View>
  </View>
</View>
 
 {/* Place an order*/}

 <TouchableOpacity onPress={() => alert("Your order has been placed!")}>
  <View style={styles.orderWrapper}>
    <Text style={styles.orderText}> Place an order</Text>
    <Feather name="chevron-right" size={18} color={Colors.black}></Feather>

  </View>
 </TouchableOpacity>


</View>

        </View>
  
  );
};

const styles = StyleSheet.create({  
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },  
  headerWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20, 
  },
  headerLeft: {
    borderColor: Colors.textLight,
    borderWidth: 2,
    padding: 12,
    borderRadius: 10,
  },
  headerRight: {
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 10,
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  titlesWrapper:{
    paddingHorizontal: 20,
    marginTop: 30,
},
  title:{
    fontFamily: 'Montserrat-Bold',
    fontSize: 32,
    color: Colors.textDark,
    width: '60%',
  },
  priceWrapper:{
    marginTop: 20,
    paddingHorizontal: 20,

  },
  PriceText:{
    color: Colors.price,
    fontFamily: 'Montserrat-Bold',
    fontSize: 32,
  },

  infoWrapper: {
  paddingHorizontal: 20,
  marginTop: 30,
  gap: 20,
},
infoItem: {
  marginBottom: 15,
},
infoLabel: {
  fontFamily: 'Montserrat-Regular',
  fontSize: 14,
  color: '#B0B0B0', // grey color
  marginBottom: 4,
},
infoValue: {
  fontFamily: 'Montserrat-Bold',
  fontSize: 18,
  color: Colors.textDark,
},
imageWrapper:{
  alignItems: 'flex-start', 
  marginLeft: 100, 
},
rowWrapper:{
  flexDirection: 'row',
  alignItems: 'flex-start',
  marginTop: -200,
  paddingHorizontal: 20,
  },
  ingredientsContainer: {
  paddingHorizontal: 20,
  marginTop: 30,
},

ingredientsTitle: {
  fontFamily: 'Montserrat-Bold',
  fontSize: 18,
  color: Colors.textDark,
  marginBottom: 15,
},

ingredientsWrapper: {
  flexDirection: 'row',
  gap: 12,
},

ingredientBox: {
  width: 60,
  height: 60,
  backgroundColor: '#FFFFFF',
  borderRadius: 12,
  justifyContent: 'center',
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3, // Android shadow
},

ingredientImage: {
  width: 35,
  height: 35,
  resizeMode: 'contain',
},
orderWrapper:{
  marginTop: 30,
  marginHorizontal: 20,
  backgroundColor: Colors.primary,
  borderRadius: 50,
  paddingVertical: 25,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
},
orderText:{
  fontFamily: 'Montserrat-Bold',
  fontSize: 14,
  marginRight: 10,


},

});