import { router } from 'expo-router';

/** Go back, or to Browse when the page was opened directly (a link or a refresh) and has no history. */
export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/(tabs)/browse');
}
