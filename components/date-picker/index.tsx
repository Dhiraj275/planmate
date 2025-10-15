import { Text, View } from 'react-native';
import { Calendar, DateData, LocaleConfig } from 'react-native-calendars';
LocaleConfig.locales['custom'] = {
  monthNames: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ],
  monthNamesShort: [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ],
  dayNames: [
    'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
  ],
  dayNamesShort: ['S', 'M', 'T', 'W', 'T', 'F', 'S'], // 👈 short names here
};
LocaleConfig.defaultLocale = 'custom';
const DatePicker = ({ accent="#FF9C01", date, handleDateChange }: { accent?: string, date: Date, handleDateChange: (date: DateData) => void }) => {
  var selectedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

  return (
    <View>
      <Calendar
        markedDates={{
          [selectedDate]: {
            selected: true,
            selectedColor: accent,
          },
        }}
        onDayPress={handleDateChange}
        hideExtraDays
        theme={{
          calendarBackground: '#161622',
          todayBackgroundColor: '#161622',
          todayTextColor: accent,
          todayButtonFontFamily: 'Poppins-Bold',
          dotColor: '#fff',
          selectedDayBackgroundColor: accent,
          selectedDayTextColor: '#161622',
          dayTextColor: '#ffffff',
          textDisabledColor: '#666666',
          monthTextColor: accent,
          arrowColor: accent,
          textSectionTitleColor: '#fff7',
          textDayFontFamily: 'Poppins-Regular',
          textMonthFontFamily: 'Poppins-Bold',
          textDayHeaderFontFamily: 'Poppins-Medium',
          textDayFontSize: 18,
          textMonthFontSize: 18,
          textDayHeaderFontSize: 16,
          indicatorColor: accent,
        }}
      />
    </View>
  );
};

export default DatePicker