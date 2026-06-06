import React from 'react'
import {Typography} from '@mui/material';
import V from './V';

export default function U(props) {
  return (
     <>
        <Typography variant="h3">U -  {props.name21}</Typography>
        <V name22={props.name21}></V>
    </>
  )
}
