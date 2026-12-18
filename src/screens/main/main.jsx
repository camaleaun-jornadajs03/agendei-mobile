import { Image } from "react-native";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useIsFocused } from '@react-navigation/native';
import icon from "../../constants/icon.js";

import AbaHome from "../abahome/abahome.jsx";
import AbaCalendar from "../abacalendar/abacalendar.jsx";
import AbaProfile from "../abaprofile/abaprofile.jsx";

const Tab = createBottomTabNavigator();

// React Navigation 7 removed the unmountOnBlur option. This keeps the
// same behaviour: the tab unmounts when it loses focus and reloads its
// data when it comes back.
function UnmountOnBlur({ children }) {
    const isFocused = useIsFocused();

    return isFocused ? children : null;
}

function unmountOnBlurLayout({ children }) {
    return <UnmountOnBlur>{children}</UnmountOnBlur>;
}

function Main() {
    return <Tab.Navigator>
        <Tab.Screen name="Home" component={AbaHome} options={{
            headerTitleAlign: "center",
            headerTitle: () => {
                return <Image source={icon.logo} style={
                    { width: 125, height: 29 }
                } />
            },
            tabBarShowLabel: false,
            tabBarIcon: ({ focused }) => {
                return <Image source={icon.home} style={
                    {
                        width: 25,
                        height: 25,
                        opacity: focused ? 1 : 0.3
                    }
                } />
            }
        }} />

        <Tab.Screen name="Calendar" component={AbaCalendar} layout={unmountOnBlurLayout} options={{
            headerTitleAlign: "center",
            headerTitle: () => {
                return <Image source={icon.logo} style={
                    {
                        width: 125,
                        height: 29
                    }
                } />
            },
            tabBarShowLabel: false,
            tabBarIcon: ({ focused }) => {
                return <Image source={icon.calendar} style={
                    {
                        width: 25,
                        height: 25,
                        opacity: focused ? 1 : 0.3
                    }
                } />
            }
        }} />

        <Tab.Screen name="Profile" component={AbaProfile} layout={unmountOnBlurLayout} options={{
            headerTitleAlign: "center",
            headerTitle: () => {
                return <Image source={icon.logo} style={
                    { width: 125, height: 29 }
                } />
            },
            tabBarShowLabel: false,
            tabBarIcon: ({ focused }) => {
                return <Image source={icon.profile} style={
                    {
                        width: 25,
                        height: 25,
                        opacity: focused ? 1 : 0.3
                    }
                } />
            }
        }} />
    </Tab.Navigator>
}

export default Main;