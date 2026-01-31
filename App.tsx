import { useState } from "react";
import { Alert, Platform, StyleSheet, Text, View } from "react-native";
import {
  AppHost,
  HStack,
  List,
  Section,
  Spacer,
  Text as SwiftUIText,
} from "@expo/ui/swift-ui";
import { listStyle } from "@expo/ui/swift-ui/modifiers";

/**
 * Minimal reproduction: tapping empty space (Spacer) in an HStack
 * inside a List row does NOT trigger the onPress/Button action.
 *
 * In native SwiftUI this is solved with `.contentShape(Rectangle())`
 * but that modifier is not yet available in @expo/ui.
 */

function SwiftUIDemo() {
  const [count, setCount] = useState(0);

  return (
    <AppHost style={{ flex: 1 }}>
      <List modifiers={[listStyle("insetGrouped")]}>
        <Section title="Tap the row (try tapping the empty space between texts)">
          {/* This HStack has a Spacer between two Text elements.
              Tapping on the Text works, but tapping the empty space does NOT
              because there is no contentShape modifier available. */}
          <HStack
            onPress={() => {
              setCount((c) => c + 1);
              Alert.alert("Tapped", `Count: ${count + 1}`);
            }}
          >
            <SwiftUIText>Left label</SwiftUIText>
            <Spacer />
            <SwiftUIText>Right value</SwiftUIText>
          </HStack>
        </Section>

        <Section title="Expected behavior">
          <SwiftUIText>
            {`Tapping anywhere on the row above should trigger the alert, but only tapping directly on the text works. In native SwiftUI this is fixed with .contentShape(Rectangle()).`}
          </SwiftUIText>
        </Section>
      </List>
    </AppHost>
  );
}

export default function App() {
  if (Platform.OS !== "ios") {
    return (
      <View style={styles.container}>
        <Text>This reproduction only applies to iOS (@expo/ui/swift-ui).</Text>
      </View>
    );
  }

  return <SwiftUIDemo />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
});
