const getHome=(req,res)=>{
    res.render('home',{
        title:"Home Page"
    })
}


module.exports={getHome}