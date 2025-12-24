import { createContext, useReducer } from "react";

 export const PostList =createContext({
postList :[],
addPost:()=>{},
deletePost:()=>{}

});


const postListReducer =(CurrPostList , action)=>{
  let newPostList = CurrPostList;
  if (action.type === "DELETE_POST") {
   newPostList= CurrPostList.filter(post => post.id !== action.payload.postId);
  }
  else if (action.type === "ADD_POST") {
   newPostList = [action.payload, ...CurrPostList];
  }
  return newPostList;
}


const PostListProvider =({children})=>{



const [postList, dispatchPostlist] = useReducer(postListReducer, DEFAULT_POST);

const addPost = (userId, postTitle, postBody,  reactions, tags) => {
  dispatchPostlist({
    type: "ADD_POST",
    payload: {
      id: Date.now(),
      title: postTitle,
      body: postBody,
      reaction: reactions,
      userId: userId,
      tags: tags,
    },
  });
 

};


const deletePost = (postId) => {
dispatchPostlist({
  type: "DELETE_POST",
  payload: { postId},
});
}

return <PostList.Provider value={{postList, addPost,deletePost}}> {children} 
</PostList.Provider>;

}

const DEFAULT_POST =[{
  id:"1",
  title:"Going to vaction",
  body:"Hi everyOne , I am going to Pokhar in a vaction ",
  reaction:"5",
  userId:"user-7",
  tags:["vaction","Pokhara","Happy"]
},
{
 id:"2",
  title:"passing BIT",
  body:"Hi everyOne, pass in BIT exam ",
  reaction:"10",
  userId:"user-8",
  tags:["Graduating","Happy"]
}
]
export default PostListProvider;;