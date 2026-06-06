import React from 'react'
import {Typography} from '@mui/material';
import N from './N';

export default function M(props) {
  return (
     <>
        <Typography variant="h1">M -  {props.name13}</Typography>
        <N name14={props.name13}></N>
    </>
  )
}
