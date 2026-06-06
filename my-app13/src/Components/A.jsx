import { Typography } from "@mui/material";
import B from "./B";

export default function A(props) {
  //formal arugment name can be anything

  console.log(props.name1);
  //every function return something
  return (
    <>
      <Typography variant="h1">A - {props.name1}</Typography>
      <B name2={props.name1}></B>
    </>
  );
}
