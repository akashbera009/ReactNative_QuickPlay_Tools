import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    header: {
        fontSize: 30,
        fontWeight: 700,
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 'auto',
        backgroundColor: "#bffc8dff",
        paddingHorizontal: 40,
        borderRadius: 30,
        paddingVertical: 10
    },
    container: {
        width: '100%',
        flex: 1,
        padding: 20,
        backgroundColor: '#d3fdf8ff',
    },
    imagesIcon: {
        width: 100,
        height: 100,
        margin: 'auto',
    },
    Middle: {
        margin: 'auto',
    },
    innerContainer: {
        width: '100%',
        margin: 'auto'
    },
    box: {
        height: 100,
        width: 100,
        margin: 5,
        backgroundColor: '#639fabff',
        borderWidth: 1,
        borderColor: 'black',
        borderRadius: 5,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'

    },
    reloadbutton: {
        width: '80%',
        height: 30,
        backgroundColor: '#ffac30ff',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 'auto',
        marginVertical: 20,
        borderRadius: 10
    },
    reloadText: {
        fontSize: 20,
        fontWeight: 600
    },
    turn: {
        margin: 'auto',
        marginVertical: 10,
        padding: 15,
        borderRadius: 10,
        fontSize: 20,
        fontWeight: 700,
        width: '90%',
        textAlign: 'center',
        color: '#0663b9ff'
    },
    winner: {
        width: '80%',
        backgroundColor: '#ba9cffff',
        marginVertical: 10,
        margin: 'auto',
        padding: 15,
        height: 150 , 
        borderRadius: 10,
        fontSize: 20,
        fontWeight: 700,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#0663b9ff',

    },
    turnColorX: {
        backgroundColor: '#e25239ff'
    },
    turnColorO: {
        backgroundColor: '#74e239ff'
    },
    popup: {
        position: 'absolute',
        top: 50,
        right: 0,
        width: 200,
        height: 80,
        backgroundColor: '#c34f4fff',
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center'
    }
})

export default styles 