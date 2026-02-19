import "./instrument.js"
import * as Sentry from "@sentry/node";
import express from "express";

import serviceRoute from './src/routes/service.route.js'
import authRoute from './src/routes/auth.route.js'
import portfolioRoute from './src/routes/portfolio.route.js'
import aboutRoute from './src/routes/About.route.js'
import HeroRoute from './src/routes/Herosection.route.js'
import SocialRoute from './src/routes/social.route.js'
import partnerRoute from './src/routes/partner.route.js'
const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))

// app.get("/debug-sentry", function mainHandler(req, res) {
//   throw new Error("My first Sentry error!");
// });
app.get('/hello',(req,res)=>{
    res.send("Hello World")
})
app.use('/api/service',serviceRoute)
app.use('/api/auth',authRoute)
app.use('/api/portfolio',portfolioRoute)
app.use('/api/about',aboutRoute)
app.use('/api/hero',HeroRoute)
app.use('/api/social',SocialRoute)
app.use('/api/partner',partnerRoute)



Sentry.setupExpressErrorHandler(app);


export default app