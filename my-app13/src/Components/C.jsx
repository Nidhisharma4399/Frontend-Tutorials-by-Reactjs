import {Typography} from '@mui/material';
import React from 'react'
import D from './D';

export default function C(props) {
  return (
    <>
        <Typography variant="h3">C -  {props.name3}</Typography>
        <D name4={props.name3}></D>
    </>
  )
}