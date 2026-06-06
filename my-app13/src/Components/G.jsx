import React from 'react';
import {Typography} from '@mui/material';
import H from './H';

export default function G(props) {
  return (
    <>
        <Typography variant="h1">G -  {props.name7}</Typography>
        <H name8={props.name7}></H>
    </>
  )
}
