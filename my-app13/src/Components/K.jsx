import React from 'react'
import {Typography} from '@mui/material';
import L from './L';

export default function K(props) {
  return (
     <>
        <Typography variant="h5">K -  {props.name11}</Typography>
        <L name12={props.name11}></L>
    </>
  )
}
