import React from 'react'
import {Typography} from '@mui/material';
import T from './T';

export default function S(props) {
  return (
     <>
        <Typography variant="h1">S -  {props.name19}</Typography>
        <T name20={props.name19}></T>
    </>
  )
}
