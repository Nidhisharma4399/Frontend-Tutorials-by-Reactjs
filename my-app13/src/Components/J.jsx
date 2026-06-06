import React from 'react'
import {Typography} from '@mui/material';
import K from './K';

export default function J(props) {
  return (
     <>
        <Typography variant="h4">J -  {props.name10}</Typography>
        <K name11={props.name10}></K>
    </>
  )
}
