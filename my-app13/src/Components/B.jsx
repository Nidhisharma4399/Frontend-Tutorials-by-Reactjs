import React from 'react'
import C from './C'
import { Typography } from '@mui/material';

export default function B(props) {
  console.log(props.name1);
  return (
    <>
        <Typography variant="h2">B -  {props.name2}</Typography>
        <C name3={props.name2}> </C>
    </>
  )
}