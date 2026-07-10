const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const EmployeeModel = require("./employee");

const db = "mongodb://127.0.0.1:27017/UOJ";

mongoose.connect(db)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

router.post("/save", async (req, res) => {
    try {

        const {
            firstName,
            lastName,
            email,
            phoneNumber,
            employeeId
        } = req.body;

        const newEmployee = new EmployeeModel({
            firstName,
            lastName,
            email,
            phoneNumber,
            employeeId
        });

        const data = await newEmployee.save();

        res.status(201).json({
            message: "Employee Created Successfully",
            data: data
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Failed to Save Employee"
        });

    }
});


      router.get('/findall',async( req,res) => {
          try {
            const allEmployees = await EmployeeModel.find({});
            res.status(200).json(allEmployees);
          }catch(error){
              console.error("Error retrieving all employees:",error);
              res.status(500).json("Internal Server Error");
          }
      });

      router.get('/findfirst',async (req,res) => {
        try{
          const firstEmployee = await EmployeeModel.findOne({});

          if(!firstEmployee){
            return res.status(404).json({ message:"No employee found"})
          }res.status(200).json(firstEmployee);
          }catch(error){
              console.error("Error retrieving first employees:",error);
              res.status(500).json("Internal Server Error");
          
        }
      });

      router.delete('/delete/:id',async (req,res) =>{
        try{
          const targetId = req.params.id;

          const result = await EmployeeModel.deleteOne({employeeId : targetId});

          if(result.deletedCount === 0){
            return res.status(404).json({message:"Employee not found to delete"})
          }

          res.status(200).json({message:"Employee succesfully deleted"});
        }catch(error){
              console.error("Error retrieving all employees:",error);
              res.status(500).send("Internal Server Error");
        }
      });

      router.delete('/delete',async (req,res) =>{
                  try{
                    const emId = req.body._id;
                    if (!empId){
                      return res.status(400).json({message:"Missing required field: _id"});
                    }
                    const deletedEmployee = await EmployeeModel.findByIdAndDelete(empId);
                    if(!deletedEmployee){
                      return res.status(404).json({message:"Employee not found with that _id"});
                    }
                    res.status(200).json({
                      message:"Employee sucessfully deleted",
                      deletedData:deletedEmployee
                    });
          
                    res.status(200).json({message:"Employee succesfully deleted"});
                  }catch(error){
                        console.error("Error retrieving all employees:",error);
                        res.status(500).send("Internal Server Error");
                  }
                });

module.exports = router;