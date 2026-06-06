import React from 'react'
import {Typography} from '@mui/material';
import S from './S';

export default function R(props) {
  return (
     <>
        <Typography variant="h6">R -  {props.name18}</Typography>
        <S name19={props.name18}></S>
    </>
  )
}
