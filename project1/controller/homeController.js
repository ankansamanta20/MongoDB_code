const getHome=(req,res)=>{
    res.render('home',{
        title:"Home Page",
        cssFile:undefined

    })
}


module.exports={getHome}