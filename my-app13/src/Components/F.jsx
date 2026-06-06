import React from 'react';
import {Typography} from '@mui/material';
import G from './G';

export default function F(props) {
  return (
    <>
        <Typography variant="h6">F -  {props.name6}</Typography>
        <G name7={props.name6}></G>
    </>
  )
}
