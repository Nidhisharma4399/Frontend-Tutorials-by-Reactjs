import React from 'react'
import {Typography} from '@mui/material';
import Q from './Q';

export default function P(props) {
  return (
     <>
        <Typography variant="h4">P -  {props.name16}</Typography>
        <Q name17={props.name16}></Q>
    </>
  )
}
