const fs = require('fs').promises;
async function createfs(){
   try{ await fs.mkdir('my-folder');
    console.log("folder created")
}catch(err){
    console.log(err);
}

}

createfs();