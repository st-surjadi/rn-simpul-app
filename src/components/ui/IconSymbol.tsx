import { Platform, StyleSheet } from "react-native";
import { SymbolView, type SFSymbol } from "expo-symbols";
import { Feather } from "@expo/vector-icons";

type FeatherIcon = React.ComponentProps<typeof Feather>["name"];

/**
 * Map from our app icon names to platform-specific icon identifiers.
 * SF Symbols on iOS, Feather on Android/web.
 */
const ICON_MAP = {
  home: { sf: "house.fill" as SFSymbol, feather: "home" as FeatherIcon },
  search: {
    sf: "magnifyingglass" as SFSymbol,
    feather: "search" as FeatherIcon,
  },
  bookmark: {
    sf: "bookmark.fill" as SFSymbol,
    feather: "bookmark" as FeatherIcon,
  },
  user: { sf: "person.fill" as SFSymbol, feather: "user" as FeatherIcon },
} as const;

export type IconName = keyof typeof ICON_MAP;

interface IconSymbolProps {
  name: IconName;
  size?: number;
  color: string;
}

export function IconSymbol({
  name,
  size = 18,
  color,
}: IconSymbolProps): React.JSX.Element {
  const icon = ICON_MAP[name];

  if (Platform.OS === "ios") {
    return (
      <SymbolView
        name={icon.sf}
        size={size}
        tintColor={color}
        style={styles.icon}
        resizeMode="scaleAspectFit"
      />
    );
  }

  return <Feather name={icon.feather} size={size} color={color} />;
}

const styles = StyleSheet.create({
  icon: {
    alignItems: "center",
    justifyContent: "center",
  },
});
