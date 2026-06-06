import React from 'react'
import {Typography} from '@mui/material';
import J from './J';

export default function I(props) {
  return (
     <>
        <Typography variant="h3">I -  {props.name9}</Typography>
        <J name10={props.name9}></J>
    </>
  )
}
