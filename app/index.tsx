import { Redirect } from 'expo-router';

export default function Index() {
  // Redirect to auth flow first
  return <Redirect href="/auth/login" />;
}
