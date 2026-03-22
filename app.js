const express = require('express');
const sequelize = require('./config/db');
const Books = require('./Model/Books');
const User = require('./Model/User');
const multer = require('multer');
const app  = express();
const os = require('os');
const fs = require('fs');
const {Parser} = require('json2csv');
const session = require('express-session');


const logger =(req,res,next)=>{
    const logEntry = {
        time: new Date().toISOString(),
        ip:req.id || req.connection.remoteAddress,
        method: req.method,
        url:req.url,
        platform:os.platform(),
    
    };
    const opts = {header:false};
    try{
        const parser = new Parser(opts);
        const csv = parser.parse(logEntry) + '\n';
    fs.appendFile('data.csv',csv,(err)=>{
        if (err) throw err;

    });
    }catch(err){
        console.log('data loging',err);
    }
   // console.log(logEntry);
    next();
};

app.use(logger);

app.use(session({
    secret:'aj86hfud92',
    resave:false,
    saveUninitialized:true,
    cookie:{secure:false}
}))
app.set('view engine','ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(express.static('public'));
app.use('/uploads',express.static('uploads'));
sequelize.sync({alter:true})
.then(()=>{
    console.log('sync done');
})
.catch((err)=>{
    console.error("errur",err);
})





const storage = multer.diskStorage({
    destination:function(req,file,cb){
        cb(null, 'uploads')
    },
    filename: function(req,file,cb){
        cb(null,Date.now()+'-'+file.originalname);
    }
});
const upload = multer({storage:storage});

app.post('/add',upload.single('img'),async(req,res)=>{
    try{
        const title = req.body.title;
        const author = req.body.author;
        const category = req.body.category;
        const description = req.body.description;
        const userImg = req.file ? req.file.filename : null;
        await Books.create({
            title:title,
            author: author,
            category:category,
            description:description,
            url:userImg
        });
        res.redirect('/admin');
    }catch(err){
        console.log('erreur',err);
    }
})
app.get('/',async (req,res)=>{
   try {
   const book = await Books.findAll();
   res.render('index',{books:book});
    }catch(err){
        console.log("erreur",err);
    }

})
app.get('/lib',async(req,res)=>{
    try {
   const book = await Books.findAll();
   res.render('lib',{books:book});
    }catch(err){
        console.log("erreur",err);
    }
})

app.get('/admin',async(req,res)=>{
    const user = req.session.user;
    if(user){
    try {
   const book = await Books.findAll();
   res.render('admin',{books:book,name:user});
    }catch(err){
        console.log("erreur",err);
    }}
    else{
        res.redirect('/login');
    }
})

app.get('/delete/:id',async(req,res)=>{
    try {
   const bookId = req.params.id;
   await Books.destroy({
    where:{
        id:bookId
    }
   })
   res.redirect('/admin');
    }catch(err){
        console.log("erreur delete",err);
    }
})

app.post('/modify',upload.single('img'),async(req,res)=>{
    try {
   const {id,...updateData}= req.body;
   
   if(req.file){
updateData.url = req.file.filename;

   }
   await Books.update(updateData,{
    where:{
        id:id
    }
   })
   res.redirect('/admin');
    }catch(err){
        console.log("erreur delete",err);
    }
})


app.get('/get-book/:id',async(req,res)=>{
    try {
   const bookId = req.params.id;

  
   const book = await Books.findByPk(bookId);
   if(book){
    res.json(book);
   }else{
    res.status(404).json({error:"not found"});
   }
  
    }catch(err){
        console.log("erreur delete",err);
    }
})

app.get('/login',(req,res)=>{
    res.render('login');
  //  const {id,...updateData}= req.body;
})


app.get("/list",async(req,res)=>{
     const book = await User.findAll();
     res.send(book);
})
app.post('/loginForm',async(req,res)=>{
   
    const Data= req.body;
    try{
        const result = await User.findOne({where:{email:Data.email}});
        if(!result){
            res.send('you not exist');
        }else{
            if(result.email == Data.email && result.password == Data.password){
                
                req.session.user={
                    id:result.id,
                    email:result.email,
                    name:result.name
                };
              
                return res.redirect('/admin'); 
            }
            else{res.redirect('login');
                 
            }
        }
}catch(err){console.log('erreur logging',err)}
    //console.log(updateData);
    //res.send(updateData);
})
app.listen('3000',()=>{
    console.log("Done, server started");
})