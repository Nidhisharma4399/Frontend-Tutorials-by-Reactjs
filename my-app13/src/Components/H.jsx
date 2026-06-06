import React from 'react'
import {Typography} from '@mui/material';
import I from './I';

export default function H(props) {
  return (
     <>
        <Typography variant="h2">H -  {props.name8}</Typography>
        <I name9={props.name8}></I>
    </>
  )
}
