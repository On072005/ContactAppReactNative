import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
} from "react-native";

import HelloWord from "./android/app/src/components/HelloWord";
import EquationSolver from "./android/app/src/components/EquationSolver";
import Child from "./android/app/src/components/Child";
import Calculator from "./android/app/src/components/Calculator";
import BMICalculator from "./android/app/src/components/BMICalculator";
import TwoSection from "./android/app/src/components/TwoSection";
import FlexLayoutExample from "./android/app/src/components/FlexLayoutExample";
import Grid3x3 from "./android/app/src/components/Grid3x3";
import ProductGrid from "./android/app/src/components/ProductGrid";
import StudentManager from "./android/app/src/components/StudentManager";
import ContactApp from "./android/app/src/components/ContactApp";


// const App = () => {
//   return <HelloWord />;
// };

// const App = () => {
//   return (
//     <HelloWord
//       name="Hồ Thị Ơn"
//       alertMessage="Bạn vừa nhấn vào nút thành công 🚀"
//     />
//   );
// };


//Giải phương trình bậc nhất//
// const App = () => {
//   return (
//     <SafeAreaView style={styles.container}>
//       <EquationSolver title="Giải phương trình bậc nhất" />
//     </SafeAreaView>
//   );
// };
//
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });


// export default function App() {
//   return <Child />;
// }

// function App() {
//   return <Calculator />;
// }

// function App() {
//   return <BMICalculator />;
// }
// function App() {
//   return <TwoSection />;
// }

// function App() {
//   return <FlexLayoutExample/>;
// }

// function App() {
//   return <Grid3x3/>;
// }

// function App() {
//   return <ProductGrid/>;
// }

// function App() {
//   return <StudentManager/>;
// }
function App() {
  return <ContactApp/>;
}

export default App;

