import { ID, Query } from "appwrite"
import {storage, tablesDB } from "./appwrite.js"

const DB_ID=import.meta.env.VITE_DATABASE_ID
const post_coll=import.meta.env.VITE_COLLECTION_POST_ID
const user_coll=import.meta.env.VITE_COLLECTION_USER_ID
const bucket=import.meta.env.VITE_BUCKET_ID
const commentcol=import.meta.env.VITE_COLLECTION_COMMENT_ID
const likecol=import.meta.env.VITE_COLLECTION_LIKE_ID




// create post function
export const createPost= async(data,id)=>{
    // data
    try{
        // thumbnail url
        let url=""
         if(data.thumbnail && data.thumbnail[0]){
         const res= await storage.createFile({
            bucketId:bucket,
            fileId:ID.unique(),
            file:data.thumbnail[0]
         });
        
        url=storage.getFileView({
            bucketId:bucket,
            fileId:res.$id
         })
        }
        // document create
        console.log("url",url)
        const res=await tablesDB.createRow({
            databaseId:DB_ID,
            tableId:post_coll,
            rowId:ID.unique(),
            data:{
               userId: id,
               thumbnail: url,
               title: data.title,
               blogcontent: data.blogcontent,
               category: data.category,
               tags: data.tags ?? [],
               status: data.status,
               comment: [],
               like: [],
               
            }
        })
        return res
        

    }
    catch(error){
        console.log("error occured while posting",error)
    }
}

// getuserpost
export const getUserPost=async(id)=>{
    try{
       const res= await tablesDB.listRows({
            databaseId:DB_ID,
            tableId:post_coll,
            queries:[Query.equal("userId",id)]
        })
        return res
    }
    catch(error){
       console.log("error occured while fetching user post",error)
    }


}

// get post by id
export const getPostById=async(id)=>{
    try{
       
        const res=await tablesDB.getRow({
            databaseId:DB_ID,
            tableId:post_coll,
            rowId:id
        })
        return res
    }
    catch(error){
         console.log("error occured while fetching post by id",error)
    }
}

// update post by id
export const updatePostById=async(id,post)=>{
   try{

      let url=""
      const selectedFile=post.thumbnail?.[0]
         if(selectedFile instanceof File){
         const res= await storage.createFile({
            bucketId:bucket,
            fileId:ID.unique(),
            file:post.thumbnail[0]
         });
        
        url=storage.getFileView({
            bucketId:bucket,
            fileId:res.$id
         })
        }
        else{
          url=post.thumbnail
        }
     const res= await tablesDB.updateRow({
        databaseId:DB_ID,
        tableId:post_coll,
        rowId:id,
        data:{
             
               thumbnail: url,
               title: post.title,
               blogcontent: post.blogcontent,
               category: post.category,
               tags: post.tags ?? [],
               status: post.status,
               comment: [],
               like: [],
        }
   })
     return res
}
   catch(error){
        console.log("error occured while updating post",error)
   }
}

// delete post by id
export const deletePostById=async(id)=>{
    try{
        const res= await tablesDB.deleteRow({
            databaseId:DB_ID,
            tableId:post_coll,
            rowId:id
        })
        return res
    }
    catch(error){
        console.log("error occured while deleting post",error)
    }
}

export const getUserData=async(userid)=>{
     try{
       const res=await tablesDB.listRows({
          databaseId:DB_ID,
          tableId:user_coll,
          queries:[Query.equal("UserId",userid)]
        })
        return res
     }
     catch(error){
        console.log("error occured while getting user data")
     }
}

// update user data
export const updateUserData=async(docid,userdata)=>{
     
     try{

      let url=""
      const selectedFile=userdata.ProfilePic?.[0]
         if(selectedFile instanceof File){
         const res= await storage.createFile({
            bucketId:bucket,
            fileId:ID.unique(),
            file:userdata.ProfilePic[0]
         });
        
        url=storage.getFileView({
            bucketId:bucket,
            fileId:res.$id
         })
        }
        else{
          url=userdata.ProfilePic
        }
     const res= await tablesDB.updateRow({
        databaseId:DB_ID,
        tableId:user_coll,
        rowId:docid,
        data:{
             FirstName:userdata.FirstName,
             LastName:userdata.LastName,
             Bio:userdata.Bio,
             ProfilePic:url
              
        }
   })
     return res
}
    catch(error){
        console.log("error occured while updating user data",error)
    }
}

// get all post
export const getAllPost=async()=>{
    try{
      const res=await tablesDB.listRows({
        databaseId:DB_ID,
        tableId:post_coll,
      })
      console.log(res)
      return res
    }
    catch(error){
        console.log("error occured while getting all post",error)
    }
}

// post comment 
export const postComment=async(data,postid,userid,cmnt)=>{
    console.log("all data",data,postid,userid,cmnt,commentcol)
    try{
      const res=await tablesDB.createRow({
        databaseId:DB_ID,
        tableId:commentcol,
        rowId:ID.unique(),
        data:{
            postId:postid,
            userId:userid,
            comment:data.comment
        }
    })
    // update post collection

    const response=await tablesDB.updateRow({
    databaseId:DB_ID,
    tableId:post_coll,
    rowId:postid,
    data:{
       comment:[...cmnt ,res.$id]
         }

    })
    return response
}
    catch(error){
        console.log("error occured while posting comment",error)
    }
}

// get all comment for a post
export const getAllCommentForPost=async()=>{
    try{
      const res=await tablesDB.listRows({
        databaseId:DB_ID,
        tableId:commentcol,
        queries:[Query.equal("postId",postid)]

      })
      return res
    }
    catch(error){
        console.log("error occured while getting all comment for post",error)
    }
}
