import {Box,Typography,Button,FormControl,FormControlLabel,FormLabel,Radio,RadioGroup,TextField}  from '@mui/material';
import axios from 'axios';
import { useState } from "react";
import React from 'react'


const Adddish = () => {

  const [selectedImage, setselectedImage] = useState(null)
  let submitDishData= async(e) => {
    e.preventDefault();
    let formData = new FormData(e.target);
    let reqFormData = Object.fromEntries(formData.entries());
    console.log("FDATA",reqFormData);
    try {
      let result = await axios.post(
        " http://localhost:5000/api/createfood",
        {
        ...reqFormData,foodimage: selectedImage
        },{
          headers:{
            "Content-Type":"multipart/form-data"
          }
        })
        alert("Food Saved Successfully")
    } catch (error) {
      console.log(error);
    }
  }
  
  return (
    <>
    <Box sx={{ background: "white", height: "100%", width: "100vw" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          pt: 9,
        }}
      >
        <Box
          component="form"
          onSubmit={(e)=>submitDishData(e)}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            p: 4,
            border: "2px solid #ccc",
            borderRadius: "8px",
            backgroundColor: "#fff",
            width: "100%",
            maxWidth: "500px",
          }}
        >
          <Typography
            variant="h4"
            align="center"
            sx={{
              fontWeight: 700,
              fontSize: 20,
              mb: 2,
              color: "black",
            }}
          >
            Add Dish
          </Typography>

          <TextField
            fullWidth
            type="text"
            name="foodname"
            label="Dish Name"
            variant="outlined"
          />
          <TextField
            fullWidth
            type="text"
            name="description"
            label="Description"
            variant="outlined"
          />
          <TextField
            fullWidth
            type="number"
            name="price"
            label="Price"
            variant="outlined"
          />

          <FormControl>
            <FormLabel>Select Category</FormLabel>
            <RadioGroup row name="category" defaultValue="beverage">
              <FormControlLabel sx={{ color: "black" }}
                label="Appetizer"
                value="appetizer"
                control={<Radio />}
              />
              <FormControlLabel sx={{ color: "black" }}
                label="Beverage"
                value="beverage"
                control={<Radio />}
              />
              <FormControlLabel sx={{ color: "black" }}
                label="Main-course"
                value="main-course"
                control={<Radio />}
              />
              <FormControlLabel sx={{ color: "black" }}
                label="Dessert"
                value="dessert"
                control={<Radio />}
              />
            </RadioGroup>
          </FormControl>

          <TextField
            fullWidth
            type="file"
            onChange={(e) => setselectedImage(e.target.files[0])}
            name="foodimage"
            variant="outlined"
            // InputLabelProps={{ shrink: true }}
          />

          <Button
            type="submit"
            variant="contained"
            color="warning"
            sx={{
              textTransform: "uppercase",
              minWidth: "120px",
              height: "45px",
              fontWeight: "bold",
              fontSize: 16,
              background: "#fd8d1d",
              transition: "all 0.2s ease-in-out",
            }}
          >
            Add Dish
          </Button>
        </Box>
      </Box>
    </Box>
    
    </>
  )
}

export default Adddish