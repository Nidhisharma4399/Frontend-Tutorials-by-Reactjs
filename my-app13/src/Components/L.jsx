import React from 'react'
import {Typography} from '@mui/material';
import M from './M';

export default function L(props) {
  return (
     <>
        <Typography variant="h6">K -  {props.name12}</Typography>
        <M name13={props.name12}></M>
    </>
  )
}
