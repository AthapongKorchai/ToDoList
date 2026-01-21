import AsyncStorage from "@react-native-async-storage/async-storage";

export const TODO_STORAGE_KEY = "TODO_KEY";

export const saveTodosToStorage = async (todos: any) => {
  try {
    const jsonValue = JSON.stringify(todos);
    await AsyncStorage.setItem(TODO_STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error("Error saving todos to storage", error);
  }
};

export const getTodosFromStorage = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(TODO_STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error("Error getting todos from storage", error);
    return null;
  }
};

export const removeTodos = async () => {
  return await AsyncStorage.removeItem(TODO_STORAGE_KEY);
};
