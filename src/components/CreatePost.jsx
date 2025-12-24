import React, { useContext, useRef } from "react";
import "../app.css";

import {PostList} from "../store/post-list-store"
const CreatePost = () => {

  const { addPost } = useContext(PostList);

  const userIdElement = useRef()
  const postTitleElement = useRef();
  const postBodyElement = useRef()
  const reactionElement = useRef()
  const tagsElement = useRef()
  
  const handleSubmit =(event)=>{
  event.preventDefault();

  // add input 
  const userId=userIdElement.current.value;
  const postTitle=postTitleElement.current.value;
  const postBody = postBodyElement.current.value;
  const reactions =reactionElement.current.value;
  const tags = tagsElement.current.value.trim().split(/\s+/);

  // clear all input when add inside form

 userIdElement.current.value="";
 postTitleElement.current.value=""
 postBodyElement.current.value=""
 reactionElement.current.value=""
 tagsElement.current.value=""

  addPost(userId, postTitle, postBody, reactions, tags);
  }


  return (
    <>
      <form className="createPost"   onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="userId" className="form-label">
            Enter your post Id
          </label>
          <input
            type="text"
            ref={userIdElement}
            className="form-control"
            id="userId"
            placeholder="Enter User id"
          />

          <label htmlFor="title" className="form-label">
            Post title
          </label>
          <input
            type="text"
            ref={postTitleElement}
            className="form-control"
            id="postTitle"
            placeholder="How are you feeling today.."
          />

          <label htmlFor="body" className="form-label">
            Post content
          </label>
          <textarea
            type="text"
            rows="4"
            ref={postBodyElement}
            className="form-control"
            id="postBody"
            placeholder="Tell about more.."
          />

          <label htmlFor="reactions" className="form-label">
            Number of recations
          </label>
          <input
            type="text"
            className="form-control"
            ref={reactionElement}
            id="reactions"
            placeholder="How many people reaction.."
          />

          <label htmlFor="reactions" className="form-label">
            Enter your hashtags
          </label>
          <input
            type="text"
            ref={tagsElement}
            className="form-control"
            id="tags"
            placeholder="please your tags using space"
          />


        </div>

        <button type="submit"  className="btn btn-primary">
          Post
        </button>
      </form>
    </>
  );
};

export default CreatePost;
