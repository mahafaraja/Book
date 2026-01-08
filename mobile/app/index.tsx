import { View, Text, StyleSheet } from 'react-native';
import { router, Router } from 'expo-router';
import { PrimaryButton } from '@/src/components/primaryButton';
import { spacing, typography, colors } from '@/src/constants';
import { push } from 'expo-router/build/global-state/routing';

// trying calling wavw hand components on the main page
import { HelloWave } from '@/src/components/hello-wave';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/*  hello wave here */}
      <HelloWave/>

      <Text style={typography.heading}>Book</Text>
      <Text style={typography.subheading}>
        Track your income. Respect your grind.
      </Text>
     
     <PrimaryButton
     label='Enter transaction'
     onPress={()=>router.push('./addTransaction')}/>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.Background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: '#CBD5E1',
    textAlign: 'center',
  },
  Quote: {
    fontSize :12,
    color : '#CBD5E1',
    textAlign : 'justify',
  }
});
