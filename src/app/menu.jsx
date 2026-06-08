
import React, { useState, useEffect } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import MenuItem from '../components/MenuItem';
import menuData from '../data/menuData';


export default function Menu() {

  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    console.log('Menu screen loaded — ' + menuData.length + ' dishes available');
  }, []);

  function handleSelect(id) {
    setSelectedId(selectedId === id ? null : id);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <Text style={styles.heading}>FOOD of day</Text>
      <Text style={styles.hint}>Moroccan foods</Text>


      {menuData.map((item) => (
        <MenuItem
          key={item.id}
          item={item}
          isSelected={selectedId === item.id}
          onPress={() => handleSelect(item.id)}
        />
      ))}

      {selectedId && (
        <View style={styles.selection}>
          <Text style={styles.selectionText}>
            ✓ {menuData.find((d) => d.id === selectedId).name}
          </Text>
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 20,
    fontFamily: 'sen',
    fontWeight: '500',
    color: '#C76B54',
    marginBottom: 6,
  },
  hint: {
    fontSize: 12,
    color: '#676767',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  selection: {
    marginTop: 16,
    backgroundColor: '#C76B54',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  selectionText: {
    fontSize: 15,
    color: '#F9E9B8',
    fontWeight: '500',
  },
});
