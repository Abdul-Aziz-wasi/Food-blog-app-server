const mongoose = require('mongoose');
const {Schema}= mongoose;

const ingredientSchema =new Schema({
    name:{
        type:string,
        require:true
    },
    quantity:{
        type:string,
        require:true
    }
})

const commentSchema= new Schema({
    user:{
        type:string,
        require:true
    },
    comment:{
        type:string,
        require:true
    }
})

const moreSchema =({
    prep_time:{type:string, require:true},
    cook_time:{type:string, require:true},
    servings:{type:string, require:true},
    difficulty:{type:string, require:true},
    source:{type:string, require:true},
})

const ItemSchema = new Schema({
    menuId:{
        type:Number,
        require:true
    },
    name:{
        type:String,
        require:true
    },
    thumbnail_image:{
        type:String,
        require:true
    },
    category:{
        type:String,
        require:true
    },
    instruction:{
        type:String,
        require:true
    },
    tags:[string],
    ingredients:{
        type:[ingredientSchema],
        require:true
    },
    comments:{
        type:[commentSchema],
        require:true
    },
    more:{
        type:[moreSchema],
        require:true
    }
}) 

const Item =mongoose.model('Item',ItemSchema)
module.exports=Item;