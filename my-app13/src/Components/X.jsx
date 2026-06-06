import React from 'react'
import {Typography} from '@mui/material';
import Y from './Y';

export default function X(props) {
  return (
     <>
        <Typography variant="h6">X -  {props.name24}</Typography>
        <Y name25={props.name24}></Y>
    </>
  )
}
