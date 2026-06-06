import React from 'react';
import {Typography} from '@mui/material';
import E from './E';

export default function D(props) {
  return (
    <>
        <Typography variant="h4">D -  {props.name4}</Typography>
        <E name5={props.name4}></E>
    </>
  )
}
