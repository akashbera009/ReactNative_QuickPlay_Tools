import { StyleSheet, Text, View, SectionList, ScrollView } from 'react-native'
import React from 'react'

export default function SectionListExp() {
    const user = [
        {
            id: 1,
            title: 'Anil',
            data: ["react", "R", "C++"]
        },
        {
            id: 2,
            title: 'Soumya',
            data: ["ts", 'html', 'css']
        },
        {
            id: 3,
            title: 'Kartik',
            data: ["js", "php", "ruby"]
        },
    ]
    return (
        <View style={{ width: '100%', backgroundColor: '#fddcdcff' }}>
            <Text>SectionListExp</Text>


            <SectionList
                nestedScrollEnabled={true}
                style={{ height: 100, width: '100%', marginLeft: 20 }}
                sections={user}
                // keyExtractor={(id) => id}
                renderItem={({ item }) =>
                    <Text style={{ marginLeft: 20 }}>{item}</Text>
                }
                renderSectionHeader={({ section: { title } }) =>
                    <Text style={{ fontSize: 25 }}>
                        {title}
                    </Text>}
            />

        </View>
    )
}

const styles = StyleSheet.create({})