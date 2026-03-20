import { Pressable, StyleSheet, Text } from "react-native";
import { IconSymbol, type IconName } from "./ui/IconSymbol";
import { accent, text as textColors } from "@/constants/theme";

interface TabBarItemProps {
  label: string;
  icon: IconName;
  isFocused: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

export function TabBarItem({
  label,
  icon,
  isFocused,
  onPress,
  onLongPress,
}: TabBarItemProps): React.JSX.Element {
  const color = isFocused ? textColors.onAccent : textColors.disabled;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={label}
      onPress={onPress}
      onLongPress={onLongPress}
      style={[styles.item, isFocused && styles.itemActive]}
    >
      <IconSymbol name={icon} size={18} color={color} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    height: 54,
    borderRadius: 26,
  },
  itemActive: {
    backgroundColor: accent.primary,
  },
  label: {
    fontFamily: "DMSans-SemiBold",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
