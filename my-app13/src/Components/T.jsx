import React from 'react'
import {Typography} from '@mui/material';
import U from './U';

export default function T(props) {
  return (
     <>
        <Typography variant="h2">T -  {props.name20}</Typography>
        <U name21={props.name20}></U>
    </>
  )
}
