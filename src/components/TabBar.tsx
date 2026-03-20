import { View, StyleSheet } from "react-native";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TabBarItem } from "./TabBarItem";
import { background, border } from "@/constants/theme";
import type { IconName } from "./ui/IconSymbol";

const TAB_ICONS: Record<string, IconName> = {
  index: "home",
  search: "search",
  saved: "bookmark",
  profile: "user",
};

const TAB_LABELS: Record<string, string> = {
  index: "HOME",
  search: "SEARCH",
  saved: "SAVED",
  profile: "PROFILE",
};

export function TabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps): React.JSX.Element {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrapper, { paddingBottom: insets.bottom }]}>
      <View style={styles.container}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = (): void => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = (): void => {
            navigation.emit({
              type: "tabLongPress",
              target: route.key,
            });
          };

          return (
            <TabBarItem
              key={route.key}
              label={TAB_LABELS[route.name] ?? options.title ?? route.name}
              icon={TAB_ICONS[route.name] ?? "home"}
              isFocused={isFocused}
              onPress={onPress}
              onLongPress={onLongPress}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: background.app,
    paddingHorizontal: 21,
    paddingTop: 12,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: background.surface,
    height: 62,
    borderRadius: 36,
    padding: 4,
    borderWidth: 1,
    borderColor: border.default,
  },
});
