import { getTodosFromStorage, saveTodosToStorage } from "@/constant/todo";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TodoInput from "../components/TodoInput";
import TodoListItem from "../components/TodoListItem";

export type TodoItem = {
  id: string;
  task: string;
  completed: boolean;
};

export default function Index() {
  const defaultItems: TodoItem[] = [
    { id: "1", task: "Watch a movieee", completed: false },
    { id: "2", task: "Dinner with my friends", completed: false },
    { id: "3", task: "Read a book ja", completed: false },
  ];
  const [todos, setTodos] = useState<TodoItem[]>(defaultItems);

  const handleAddTask = (task: string) => {
    setTodos([
      ...todos,
      {
        id: (todos.length + 1).toString(),
        task: task,
        completed: false,
      },
    ]);
  };

  const handleCompleteTask = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleDeleteTask = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  useEffect(() => {
    getTodosFromStorage().then((storedTodos) => {
      if (Array.isArray(storedTodos)) {
        setTodos(storedTodos);
      } else {
        setTodos(defaultItems);
      }
    });
  }, []);

  // reset for display default item
  // const handleResetTodos = () => {
  //   setTodos(defaultItems);
  //   saveTodosToStorage(defaultItems);
  // };

  useEffect(() => {
    saveTodosToStorage(todos);
  }, [todos]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={styles.container}>
        <Text style={styles.headerText}>To-Do List</Text>
        <TodoInput onAddTask={handleAddTask} />

        {/* reset for display default item */}
        {/* <Text
          onPress={handleResetTodos}
          style={{
            color: "#5e5e5e",
            marginVertical: 12,
            fontWeight: "bold",
          }}
        >
          Reset
        </Text> */}
        <TodoListItem
          todos={todos}
          onCompleteTask={handleCompleteTask}
          onDeleteTask={handleDeleteTask}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
