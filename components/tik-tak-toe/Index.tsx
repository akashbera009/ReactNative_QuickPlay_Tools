import { View, Text, Image, Alert, FlatList, TouchableOpacity, Pressable } from 'react-native'
import React, { useState } from 'react'
import styles from './Colour'
import Icons from './Icons'

export default function Index() {
    const [isCross, setIsCross] = useState<boolean>(false)
    const [gameWinner, setGameWinner] = useState<string>('')
    const [gameState, setGameState] = useState(new Array(9).fill('empty'))
    const [popup, setPopUp] = useState<string>('')

    const showPopUp = (message: string) => {
        setPopUp(message);
        setTimeout(() => {
            setPopUp('')
        }, 2000);
    }
    const reloadGame = () => {
        setIsCross(false)
        setGameWinner('')
        setGameState(new Array(9).fill('empty'))
        setPopUp('')
    }

    const checkWinner = () => {
        if (
            gameState[0] === gameState[1] &&
            gameState[0] === gameState[2] &&
            gameState[0] !== 'empty'
        ) {
            setGameWinner(`${gameState[0]} won the game! 🥳`);
        } else if (
            gameState[3] !== 'empty' &&
            gameState[3] === gameState[4] &&
            gameState[4] === gameState[5]
        ) {
            setGameWinner(`${gameState[3]} won the game! 🥳`);
        } else if (
            gameState[6] !== 'empty' &&
            gameState[6] === gameState[7] &&
            gameState[7] === gameState[8]
        ) {
            setGameWinner(`${gameState[6]} won the game! 🥳`);
        } else if (
            gameState[0] !== 'empty' &&
            gameState[0] === gameState[3] &&
            gameState[3] === gameState[6]
        ) {
            setGameWinner(`${gameState[0]} won the game! 🥳`);
        } else if (
            gameState[1] !== 'empty' &&
            gameState[1] === gameState[4] &&
            gameState[4] === gameState[7]
        ) {
            setGameWinner(`${gameState[1]} won the game! 🥳`);
        } else if (
            gameState[2] !== 'empty' &&
            gameState[2] === gameState[5] &&
            gameState[5] === gameState[8]
        ) {
            setGameWinner(`${gameState[2]} won the game! 🥳`);
        } else if (
            gameState[0] !== 'empty' &&
            gameState[0] === gameState[4] &&
            gameState[4] === gameState[8]
        ) {
            setGameWinner(`${gameState[0]} won the game! 🥳`);
        } else if (
            gameState[2] !== 'empty' &&
            gameState[2] === gameState[4] &&
            gameState[4] === gameState[6]
        ) {
            setGameWinner(`${gameState[2]} won the game! 🥳`);
        } else if (!gameState.includes('empty', 0)) {
            setGameWinner('Draw game... ⌛️');
        }
    }
    const onChangeItem = (itemNumber: number) => {
        let num: number = 876254172737
        if (gameState[itemNumber] === 'empty') {
            gameState[itemNumber] = isCross ? 'cross' : 'circle'
            setIsCross(!isCross)
        } else {
            showPopUp('Already Occupied')
        }
        checkWinner()
    }
    return (
        <View style={styles.container}>
            <Text style={styles.header}>Tic Tac Toe</Text>
            {gameWinner ? (
                <View style={styles.winner} >
                    <Text style={{ fontSize: 20 }}>
                        {`${gameWinner}`}
                    </Text>
                </View>
            ) :
                (
                    <Text style={[styles.turn, isCross ? styles.turnColorX : styles.turnColorO]}>{`${isCross ? 'cross' : 'circle'} players turn`}</Text>
                )}
            <View style={styles.Middle}>

                <FlatList
                    style={styles.innerContainer}
                    nestedScrollEnabled={true}
                    data={gameState}
                    numColumns={3}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item, index }) => (
                        <TouchableOpacity
                            disabled={gameWinner == '' ? false : true}
                            key={index} onPress={() => onChangeItem(index)}>
                            <View style={styles.box}>
                                <Icons name={item} />
                            </View>
                        </TouchableOpacity>
                    )}
                />
            </View>

            <TouchableOpacity onPress={reloadGame}>
                <View style={styles.reloadbutton}>
                    <Text style={styles.reloadText}>Restart Game</Text>
                </View>
            </TouchableOpacity>
            {popup && (
                <View style={styles.popup}>
                    <Text style={{ color: '#ffffff', fontSize: 20, textAlign: 'center' }}> Message: {popup} </Text>
                </View>
            )
            }
        </View>
    )
}
