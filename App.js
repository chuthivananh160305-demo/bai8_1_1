import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView
} from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


// LOGIN SCREEN
function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Sign In</Text>

      <Text style={styles.label}>Email ID</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your email here!"
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your password here!"
        secureTextEntry
      />

      <Text style={styles.forgot}>Forgot password?</Text>

      <TouchableOpacity
        style={styles.loginBtn}
        onPress={() => navigation.replace("Main")}
      >
        <Text style={styles.loginText}>Sign In</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>Or sign in with</Text>

      <View style={styles.socialRow}>

        <TouchableOpacity style={styles.googleBtn}>
          <Image
            source={require("./assets/google.png")}
            style={styles.icon}
          />
          <Text>Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.fbBtn}>
          <Image
            source={require("./assets/facebook.png")}
            style={styles.icon}
          />
          <Text style={{ color: "white" }}>Facebook</Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.signup}>
        Not yet a member? <Text style={{ color: "orange" }}>Sign Up</Text>
      </Text>

    </View>
  );
}


// EXPLORER SCREEN
function ExplorerScreen() {
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.header}>Explorer</Text>

      <TextInput
        style={styles.search}
        placeholder="Search for meals or area"
      />

      <Text style={styles.sectionTitle}>Top Categories</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>

        <View style={styles.category}>
          <Image
            source={require("./assets/pizza.png")}
            style={styles.categoryImg}
          />
          <Text>Pizza</Text>
        </View>

        <View style={styles.category}>
          <Image
            source={require("./assets/burger.png")}
            style={styles.categoryImg}
          />
          <Text>Burgers</Text>
        </View>

        <View style={styles.category}>
          <Image
            source={require("./assets/steak.png")}
            style={styles.categoryImg}
          />
          <Text>Steak</Text>
        </View>

      </ScrollView>

      <Text style={styles.sectionTitle}>Popular Items</Text>

      <View style={styles.card}>

        <Image
          source={require("./assets/food1.png")}
          style={styles.foodImg}
        />

        <View>
          <Text style={styles.foodTitle}>Food 1</Text>
          <Text>By Viet Nam</Text>
          <Text style={styles.price}>1$</Text>
        </View>

      </View>

      <View style={styles.card}>

        <Image
          source={require("./assets/food2.png")}
          style={styles.foodImg}
        />

        <View>
          <Text style={styles.foodTitle}>Food 2</Text>
          <Text>By Viet Nam</Text>
          <Text style={styles.price}>3$</Text>
        </View>

      </View>

    </ScrollView>
  );
}


// ACCOUNT SCREEN
function AccountScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={styles.profileTop}></View>

      <Text style={styles.name}>Hung Nguyen</Text>
      <Text style={styles.job}>Mobile developer</Text>

      <Text style={styles.desc}>
        I have above 5 years of experience in native mobile apps development,
        now i am learning React Native
      </Text>

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={{ color: "white" }}>Sign Out</Text>
      </TouchableOpacity>

    </View>
  );
}


// BOTTOM TAB
function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Explorer" component={ExplorerScreen} />
      <Tab.Screen name="Account" component={AccountScreen} />
    </Tab.Navigator>
  );
}


// MAIN APP
export default function App() {
  return (
    <NavigationContainer>

      <Stack.Navigator screenOptions={{ headerShown: false }}>

        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainTabs} />

      </Stack.Navigator>

    </NavigationContainer>
  );
}


// STYLE
const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff"
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20
  },

  label: {
    marginBottom: 5
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5
  },

  forgot: {
    alignSelf: "flex-end",
    color: "orange",
    marginBottom: 20
  },

  loginBtn: {
    backgroundColor: "orange",
    padding: 15,
    alignItems: "center",
    borderRadius: 5
  },

  loginText: {
    color: "white",
    fontWeight: "bold"
  },

  orText: {
    textAlign: "center",
    marginTop: 20
  },

  socialRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15
  },

  googleBtn: {
    flexDirection: "row",
    borderWidth: 1,
    padding: 10,
    width: "45%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5
  },

  fbBtn: {
    flexDirection: "row",
    backgroundColor: "#3b5998",
    padding: 10,
    width: "45%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5
  },

  icon: {
    width: 20,
    height: 20,
    marginRight: 8
  },

  signup: {
    textAlign: "center",
    marginTop: 20
  },

  header: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 10
  },

  search: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    marginBottom: 20
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10
  },

  category: {
    alignItems: "center",
    marginRight: 15
  },

  categoryImg: {
    width: 80,
    height: 80,
    borderRadius: 10
  },

  card: {
    flexDirection: "row",
    marginBottom: 15
  },

  foodImg: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 10
  },

  foodTitle: {
    fontWeight: "bold"
  },

  price: {
    color: "orange"
  },

  profileTop: {
    height: 120,
    backgroundColor: "#1da1f2",
    marginBottom: 20
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center"
  },

  job: {
    textAlign: "center",
    color: "#1da1f2"
  },

  desc: {
    textAlign: "center",
    marginVertical: 20
  },

  logoutBtn: {
    backgroundColor: "orange",
    padding: 15,
    alignItems: "center",
    borderRadius: 5
  }

});