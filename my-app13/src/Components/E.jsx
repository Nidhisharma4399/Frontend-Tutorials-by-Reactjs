import React from 'react';
import {Typography} from '@mui/material';
import F from './F';

export default function E(props) {
  return (
    <>
        <Typography variant="h5">E -  {props.name5}</Typography>
        <F name6={props.name5}></F>
    </>
  )
}
