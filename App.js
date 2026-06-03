import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './Login';
import Home from './Home';
import Perfil from './perfil';
import capa from './capa';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

<Stack.Screen
  name="capa"
  component={capa}
  options={{ headerShown: false }}
/>

        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Home"
          component={Home}
        />

        <Stack.Screen
          name="Perfil"
          component={Perfil}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}