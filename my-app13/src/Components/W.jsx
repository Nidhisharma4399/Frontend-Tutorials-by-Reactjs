import React from 'react'
import {Typography} from '@mui/material';
import X from './X';

export default function W(props) {
  return (
     <>
        <Typography variant="h5">W -  {props.name23}</Typography>
        <X name24={props.name23}></X>
    </>
  )
}
