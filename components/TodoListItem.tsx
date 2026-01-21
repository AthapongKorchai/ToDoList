import { Feather } from "@expo/vector-icons";
import React from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { TodoItem } from "../app/index";

type Props = {
  todos: any;
  onCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
};
export default function TodoListItem({
  todos,
  onCompleteTask,
  onDeleteTask,
}: Props) {
  const handleCompleteTask = (id: string) => {
    onCompleteTask(id);
  };

  const handleDeleteTask = (id: string) => {
    onDeleteTask(id);
  };

  const renderItem = ({ item }: { item: TodoItem }) => {
    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          marginVertical: 8,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            flex: 1,
            gap: 8,
          }}
        >
          <TouchableOpacity onPress={() => handleCompleteTask(item.id)}>
            <Feather
              name={item.completed ? "check-square" : "square"}
              size={24}
              color="black"
            />
          </TouchableOpacity>
          <Text
            style={[
              styles.taskLabel,
              item.completed && { textDecorationLine: "line-through" },
            ]}
          >
            {item.task}
          </Text>
        </View>
        <TouchableOpacity onPress={() => handleDeleteTask(item.id)}>
          <Feather name="trash-2" size={20} color="red" />
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View style={{ marginTop: 16 }}>
      <FlatList
        keyExtractor={(item) => item.id}
        data={todos}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  taskLabel: {
    fontSize: 18,
  },
});
