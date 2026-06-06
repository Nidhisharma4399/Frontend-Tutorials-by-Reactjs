import React from 'react'
import {Typography} from '@mui/material';
import W from './W';

export default function V(props) {
  return (
     <>
        <Typography variant="h4">V -  {props.name22}</Typography>
        <W name23={props.name22}></W>
    </>
  )
}
