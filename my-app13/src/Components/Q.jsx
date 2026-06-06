import React from 'react'
import {Typography} from '@mui/material';
import R from './R';

export default function Q(props) {
  return (
     <>
        <Typography variant="h5">Q -  {props.name17}</Typography>
        <R name18={props.name17}></R>
    </>
  )
}
