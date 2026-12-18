import { Alert, Text, View } from "react-native";
import { styles } from "./schedule.style.js";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { ptBR } from "../../constants/calendar.js";
import { useState } from "react";
import { Picker } from "@react-native-picker/picker";
import Button from "../../components/button/button.jsx";
import api from "../../constants/api.js";
import { useSafeAreaInsets } from "react-native-safe-area-context";

LocaleConfig.locales["pt-br"] = ptBR;
LocaleConfig.defaultLocale = "pt-br";

function Schedule(props) {

    //Projeto Calendario: https://github.com/wix/react-native-calendars
    //Projeto Picker: https://github.com/react-native-picker/picker

    const id_doctor = props.route.params.id_doctor;
    const id_service = props.route.params.id_service;

    const insets = useSafeAreaInsets();
    const [selectedDate, setSelectedDate] = useState("");
    // The Picker shows its first item by default, so the state must start with it.
    const [selectedHour, setSelectedHour] = useState("09:00");

    async function ClickBooking() {
        if (!selectedDate) {
            Alert.alert("Selecione o dia da reserva");
            return;
        }

        if (!selectedHour) {
            Alert.alert("Selecione o horário da reserva");
            return;
        }

        try {
            const response = await api.post("/appointments", {
                id_doctor: id_doctor,
                id_service: id_service,
                booking_date: selectedDate,
                booking_hour: selectedHour
            });

            if (response.data?.id_appointment)
                props.navigation.popToTop();


        } catch (error) {
            if (error.response?.data.error)
                Alert.alert(error.response.data.error);
            else
                Alert.alert("Ocorreu um erro. Tente novamente mais tarde");
        }
    }

    return <View style={{ ...styles.container, marginBottom: styles.container.marginBottom + insets.bottom }}>
        <View>
            <Calendar theme={styles.theme}
                onDayPress={(day) => {
                    setSelectedDate(day.dateString)
                }}
                markedDates={{
                    [selectedDate]: { selected: true }
                }}

                minDate={new Date().toDateString()}
            />

            <View>
                <Text style={styles.textHour}>Horário</Text>
            </View>


            <View>
                <Picker selectedValue={selectedHour}
                    onValueChange={(itemValue, itemIndex) => {
                        setSelectedHour(itemValue)
                    }}>
                    <Picker.Item label="09:00" value="09:00" />
                    <Picker.Item label="09:30" value="09:30" />
                    <Picker.Item label="10:00" value="10:00" />
                </Picker>
            </View>

        </View>

        <View>
            <Button text="Confirmar Reserva" onPress={ClickBooking} />
        </View>

    </View>
}

export default Schedule;