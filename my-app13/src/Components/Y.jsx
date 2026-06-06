import React from 'react'
import {Typography} from '@mui/material';
import Z from './Z';

export default function Y(props) {
  return (
     <>
        <Typography variant="h1">Y -  {props.name25}</Typography>
        <Z name26={props.name25}></Z>
    </>
  )
}
