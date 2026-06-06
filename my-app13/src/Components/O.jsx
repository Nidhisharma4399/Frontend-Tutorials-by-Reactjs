import React from 'react'
import {Typography} from '@mui/material';
import P from './P';

export default function O(props) {
  return (
     <>
        <Typography variant="h3">O -  {props.name15}</Typography>
        <P name16={props.name15}></P>
    </>
  )
}
