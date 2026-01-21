import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  onAddTask: (task: string) => void;
};
export default function TodoInput({ onAddTask }: Props) {
  const [newTask, setNewTask] = useState<string>("");

  const handleAddTask = () => {
    if (newTask.trim() === "") return;
    onAddTask(newTask);
    setNewTask("");
  };

  return (
    <View style={{ flexDirection: "row", marginTop: 16, gap: 8 }}>
      <TextInput
        placeholder="Add a new task"
        value={newTask}
        onChangeText={setNewTask}
        style={styles.textInputContainer}
      />
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          handleAddTask();
        }}
      >
        <Text style={styles.addLabel}>Add</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  textInputContainer: {
    borderWidth: 1,
    borderColor: "#a4a4a4",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flex: 1,
  },
  addButton: {
    backgroundColor: "#258fff",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  addLabel: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});
