import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();
  const [isRTL, setIsRTL] = useState(i18n.dir() === "rtl");

  useEffect(() => {
    const handleLangChange = () => {
      setIsRTL(i18n.dir() === "rtl");
    };

    i18n.on("languageChanged", handleLangChange);
    return () => {
      i18n.off("languageChanged", handleLangChange);
    };
  }, [i18n]);

  return (
    <View style={[styles.container, isRTL ? styles.rtl : styles.ltr]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ltr: {
    flexDirection: "row",
    writingDirection: "ltr",
  },
  rtl: {
    flexDirection: "row-reverse",
    writingDirection: "rtl",
  },
});
