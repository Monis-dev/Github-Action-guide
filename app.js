import express from "express";

const app = express();

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK-Automated Deploy Works" });
});

app.get("/calculate", (req, res) => {
  try {
    const {a, b} = req.query;
    if (a === undefined || b === undefined || a === "" || b === "") {
      throw new Error({ message: "unable to fetch a or b!" });
    }
    const first = Number(a);
    const second = Number(b);
    if(isNaN(first) || isNaN(second)){
        throw new Error ({message: "Pls provide valid number"})
    }
    const result = first + second;
    res.status(200).json({message: result})
  } catch (error) {
    res.status(400).json({ status: "Unable to estabilish connection" });
  }
});

app.get("/heavy", (req, res) =>{
    setTimeout(()=>{
        console.log("Waiting for 2 sec")
    }, 2000)
    res.status(200).json({message: "Waiting 2 sec"})
})

export default app;
