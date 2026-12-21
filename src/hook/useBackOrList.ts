import { useRouter } from "next/router";

export const useBackOrList = (listPath: string) => {
  const router = useRouter();

  return () => {
    // Navigation API では同一オリジン内で戻れるかを判定できる。
    const { navigation } = window as Window & { navigation?: { canGoBack: boolean } };
    const canGoBack =
      navigation?.canGoBack ??
      (window.history.length > 1 &&
        (!document.referrer || new URL(document.referrer).origin === window.location.origin));
    if (canGoBack) {
      router.back();
    } else {
      void router.push(listPath);
    }
  };
};
