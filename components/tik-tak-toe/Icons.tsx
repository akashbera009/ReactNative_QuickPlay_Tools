import { View, Text } from 'react-native'
import React from 'react'
import { PropsWithChildren } from 'react'
import { Cross, Circle , Pencil } from './SVG/Index'

type IconProps = PropsWithChildren<{
    name: string, 
}>
const Icons = ({ name }:IconProps) => {
    switch (name) {
        case "cross":
            return <Cross height="40px" width="40px"  />
            break;
        case "circle":
            return <Circle height="40px" width="40px" />
            break;
            
            default:
            return <Pencil height="40px" width="40px"  />
            break;
    }
}

export default Icons