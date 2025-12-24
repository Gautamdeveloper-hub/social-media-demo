import { React, useState } from "react";
import "./app.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SideBar from "./components/SideBar";
import CreatePost from "./components/CreatePost";
import PostList from "./components/PostList";
import PostListProvider from "./store/post-list-store";

const App = () => {
  const [SeleteTab, setSeletedTab] = useState("Home");

  return (

    <PostListProvider>
    <div className="app-container">
      <SideBar SeleteTab={SeleteTab} setSeletedTab={setSeletedTab} />
      <div className="content">
        <Header />
        {SeleteTab === "Home"?<PostList /> : <CreatePost />}
        <Footer />
      </div>
    </div>
    </PostListProvider>
  );
};

export default App;
