import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import './global.css'; 

const App = () => {

  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Aprender React', completada: false },
    { id: 2, texto: 'Aprender Tailwind', completada: true },
  ]);

  const [nuevaTarea, setNuevaTarea] = useState('');

  const agregarTarea = () => {
    if (nuevaTarea.trim() === '') return; 

    const tarea = {
      id: Date.now(),
      texto: nuevaTarea,
      completada: false,
    };

    setTareas([...tareas, tarea]);
    setNuevaTarea('');
  };

  const toggleTarea = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  const tareasCompletadas = tareas.filter((item) => item.completada).length;
  const totalTareas = tareas.length;

  return (
    <View className="flex-1 bg-purple-50 p-6 pt-16">
      <View className="mb-8">
        <Text className="text-4xl font-bold text-gray-800 mb-2">Mis Tareas</Text>
        <Text className="text-lg text-gray-600">
          {tareasCompletadas} de {totalTareas} completadas
        </Text>

        <View className="flex-row mb-6">
          <TextInput
            className="flex-1 bg-white px-4 py-3 rounded-xl border-2 border-purple-200 text-gray-800 mr-3"
            placeholder="Escribe una nueva tarea"
            value={nuevaTarea}
            onChangeText={setNuevaTarea}
          />
          <TouchableOpacity
            className="bg-purple-500 px-4 py-3 rounded-xl items-center justify-center"
            onPress={agregarTarea}
          >
            <Text className="text-white text-lg font-bold">Agregar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView>
        {tareas.map((tarea) => (
          <View
            key={tarea.id}
            className="flex-row items-center justify-between bg-white px-4 py-3 mb-3 rounded-xl border border-purple-100"
          >
            <TouchableOpacity onPress={() => toggleTarea(tarea.id)}>
              <Text
                className={`text-lg ${tarea.completada ? 'line-through text-gray-400' : 'text-gray-800'}`}
              >
                {tarea.texto}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => eliminarTarea(tarea.id)}>
              <Text className="text-red-500 font-bold">Eliminar</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default App;
